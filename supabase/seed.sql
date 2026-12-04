-- EcoCycle AI — Optional Demo Seed Data
-- Run AFTER creating at least one auth.users account in Supabase Auth.
-- Replace the UUID below with an actual user UUID from auth.users if seeding manually.

-- Example: promote a user to recycler or admin manually:
-- update public.profiles set role = 'recycler' where id = '00000000-0000-0000-0000-000000000000';
-- update public.profiles set role = 'admin'    where id = '00000000-0000-0000-0000-000000000000';

do $$
declare
  sample_customer uuid;
begin
  select id into sample_customer from public.profiles limit 1;
  if sample_customer is not null then
    insert into public.pickups (customer_id, material, estimated_kg, payout_bdt, status, address, zone)
    values
      (sample_customer, 'PET Plastic Bottles + Aluminum Cans', 14.6, 482, 'Pending', 'Road 27, Dhanmondi, Dhaka 1209', 'Dhanmondi 27, Dhaka'),
      (sample_customer, 'Old Laptop Battery & Copper Cabling', 6.2, 1450, 'Completed', 'Road 27, Dhanmondi, Dhaka 1209', 'Dhanmondi 27, Dhaka');
  end if;
end $$;
