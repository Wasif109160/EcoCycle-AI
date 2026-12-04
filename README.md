# EcoCycle AI — Bangladesh's Autonomous Circular Economy & Smart Recycling Platform

**EcoCycle AI** turns household, apartment, and commercial waste into instant **bKash / Nagad** value and measurable climate impact across **64 districts of Bangladesh**.

## Key Features
- **Uber-Style Google Maps Tracking** (`/customer`, `/customer/tracking`): Official `@googlemaps/js-api-loader` SDK with Dark/Light themes, Dhaka neighborhoods (`Dhanmondi 27`, `Mirpur 10`, `Gulshan 1/2`, `Banani`, `Uttara`, `Mohammadpur`, `Bashundhara`, `Motijheel`), live blue user location dot, moving recycler markers, ETA bubble, traffic layer, and draggable bottom ride card.
- **AI Camera Mode** (`/customer/scanner`): Live camera / vision scan detecting `PET Plastic` (`22 BDT/kg`), estimated weight (`0.42 kg`), expected earnings (`9.24 BDT`), and `98% Recycle Score`.
- **bKash Instant Payment & QR Verification** (`/recycler/verify`, `/customer/wallet`): Smart Scale integration + QR verification with animated bKash settlement.
- **Recycler Fleet OS** (`/recycler`, `/recycler/routes`, `/recycler/performance`): Incoming Dhaka pickup queue, AI route optimization, and Recycler Vehicle Health (Battery Health, Fuel Level, Electric Van Status).
- **Dhaka Waste Heat Map & Smart Bins** (`/admin`, `/hubs`): Red/Yellow/Green Dhaka waste density map and street smart bin fill-level predictions (`87% Full • Pickup Recommended`).
- **Local Startup Modules**: Live BDT/kg Marketplace (`/marketplace`), Apartment & Society Management (`/apartments`), 45-Minute Emergency Pickup (`/emergency`), ChatGPT-style AI Eco Assistant (`/assistant`), and Community Impact (`/community`).

## Real vs Simulated (Prototype Transparency)
| Capability | Current Status | Notes |
| :--- | :--- | :--- |
| **AI Waste Scanner (`/api/scan`)** | **Real + Fallback** | Validates image (≤4MB JPEG/PNG/WebP), calls Gemini/OpenAI Vision via server-only `VISION_API_KEY`, computes BDT/kg server-side from `src/config/prices.ts`, and falls back to `Simulation mode` when no key is set. |
| **Google Maps SDK** | **Real + Fallback** | Loads `@googlemaps/js-api-loader` when `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is set; falls back to interactive Dhaka vector map with error banner if offline. |
| **Bangla / English i18n** | **Real** | Persistent `en` / `bn` switching, `<html lang>` sync, and optional Bangla numerals (`০১২৩`). |
| **Demo Metrics, Marketplace, Wallet & bKash** | **Simulated** | Uses `src/data/mockData.ts` and `src/config/prices.ts`, clearly marked with a `Demo data` badge. Real auth/DB/payment gateway planned for Phase 5. |

## Tech Stack
- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling & Motion**: Tailwind CSS v4 + Framer Motion
- **Maps**: Official Google Maps JavaScript SDK (`@googlemaps/js-api-loader`) + Dhaka Dark Vector fallback
- **Icons**: Lucide React

## Local Setup & Google Maps Key
```bash
pnpm install
```
Optional: copy `.env.example` to `.env.local` to enable live Google Maps tiles & Directions API and server-side Vision AI:
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
VISION_API_KEY=your_server_only_vision_api_key
VISION_PROVIDER=gemini
```
> **Security Note:** Never commit `.env.local` or include it in any zip/export. Rotate the key in Google Cloud Console and restrict it by HTTP referrer and to Maps JavaScript + Directions APIs only. Keep `VISION_API_KEY` server-only (no `NEXT_PUBLIC_` prefix).
*(Without an API key, EcoCycle AI automatically runs its interactive Dhaka Dark Vector map and simulation scanner mode so demos work offline/anywhere.)*

```bash
pnpm dev
```
Open `http://localhost:3000` and press `⌘K` (or `Ctrl+K`) to jump to any of the 33 screens.

## Supabase Setup (Auth & PostgreSQL Persistence)
*(Optional — if Supabase env vars are omitted, the app runs in **Demo mode (no database)** with mock data.)*

1. Create a free project at [supabase.com](https://supabase.com) and copy your URL, Anon Key, and Service Role Key into `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_server_only_service_role_key
   NEXT_PUBLIC_ENABLE_PHONE_OTP=false
   ```
2. Open the **SQL Editor** in Supabase and run [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql). This creates `profiles`, `pickups`, and `wallet_ledger` with Row Level Security (RLS), auto-creates a `customer` profile on signup, and blocks users from changing their own `role`.
3. *(Optional)* Run [`supabase/seed.sql`](supabase/seed.sql) after creating your first user to insert sample pickups.
4. **Assigning Recycler or Admin Roles Manually**: New signups are always `customer`. Promote a user in the Supabase SQL Editor:
   ```sql
   update public.profiles set role = 'recycler' where id = 'USER_UUID_HERE';
   -- or:
   update public.profiles set role = 'admin' where id = 'USER_UUID_HERE';
   ```
5. **Phone OTP (`+880`)**: Disabled by default (`NEXT_PUBLIC_ENABLE_PHONE_OTP=false`). Configure an SMS provider (e.g. Twilio) in Supabase Auth before setting it to `true`.

## Vercel Deployment
Push to GitHub and import the `ecocycle-ai` directory in Vercel. Add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in Environment Variables and deploy.
