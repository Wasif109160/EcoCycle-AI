-- EcoCycle AI — Initial Schema, Triggers & Row Level Security
create extension if not exists "pgcrypto";

-- 1. PROFILES TABLE
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text default '',
  role text not null default 'customer' check (role in ('customer', 'recycler', 'admin')),
  zone text not null default 'Dhanmondi 27, Dhaka',
  lang text not null default 'en' check (lang in ('en', 'bn')),
  created_at timestamptz not null default now()
);

-- 2. PICKUPS TABLE
create table if not exists public.pickups (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id) on delete cascade,
  recycler_id uuid references public.profiles(id) on delete set null,
  material text not null,
  estimated_kg numeric(10, 2) not null check (estimated_kg > 0),
  verified_kg numeric(10, 2),
  payout_bdt numeric(10, 2) not null default 0,
  status text not null default 'Pending' check (status in ('Pending', 'En Route', 'Completed', 'Cancelled')),
  address text not null,
  zone text not null default 'Dhanmondi 27, Dhaka',
  created_at timestamptz not null default now()
);

-- 3. WALLET LEDGER TABLE (Append-only, written ONLY server-side via service_role)
create table if not exists public.wallet_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  pickup_id uuid references public.pickups(id) on delete set null,
  amount_bdt numeric(10, 2) not null,
  rail text not null default 'bKash',
  status text not null default 'simulated' check (status in ('simulated', 'settled', 'pending')),
  created_at timestamptz not null default now()
);

-- TRIGGER: Auto-create profile row on user signup (always forces role = 'customer')
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.phone, new.raw_user_meta_data->>'phone', ''),
    'customer'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- TRIGGER: Block non-service-role updates to profiles.role
create or replace function public.prevent_role_self_escalation()
returns trigger
language plpgsql
as $$
begin
  if new.role is distinct from old.role and coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'Users cannot change their own role.';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_prevent_role_self_escalation on public.profiles;
create trigger trg_prevent_role_self_escalation
  before update on public.profiles
  for each row execute function public.prevent_role_self_escalation();

-- ENABLE ROW LEVEL SECURITY ON ALL TABLES
alter table public.profiles enable row level security;
alter table public.pickups enable row level security;
alter table public.wallet_ledger enable row level security;

-- PROFILES POLICIES
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  using (
    auth.uid() = id
    or exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
    )
  );

create policy "profiles_update_own_no_role_change"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

-- PICKUPS POLICIES
create policy "pickups_select_by_role"
  on public.pickups for select
  using (
    customer_id = auth.uid()
    or recycler_id = auth.uid()
    or (
      status = 'Pending'
      and exists (
        select 1 from public.profiles p
        where p.id = auth.uid() and p.role = 'recycler' and p.zone = pickups.zone
      )
    )
    or exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
    )
  );

create policy "pickups_insert_customer_own"
  on public.pickups for insert
  with check (customer_id = auth.uid());

create policy "pickups_update_customer_or_assigned_recycler"
  on public.pickups for update
  using (
    customer_id = auth.uid()
    or recycler_id = auth.uid()
  )
  with check (
    customer_id = auth.uid()
    or recycler_id = auth.uid()
  );

-- WALLET LEDGER POLICIES (Read-only for owner/admin; NO client insert/update/delete)
create policy "wallet_ledger_select_own_or_admin"
  on public.wallet_ledger for select
  using (
    user_id = auth.uid()
    or exists (
      select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
    )
  );
