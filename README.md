# EcoCycle AI — Bangladesh's Autonomous Circular Economy & Smart Recycling Platform

**EcoCycle AI** turns household, apartment, and commercial waste into instant **bKash / Nagad** value and measurable climate impact across **64 districts of Bangladesh**.

## Architecture

- **Frontend (`src/`)**: Next.js 16 (App Router, TypeScript, Tailwind CSS v4, Framer Motion, Google Maps JS SDK).
- **Backend (`backend/`)**: Express.js + TypeScript MVC REST API with **MongoDB Atlas (Mongoose)**, **JWT + bcrypt** authentication, **Multer** image upload, **Zod** validation, and **Gemini Vision AI** (`gemini-2.0-flash`) with automatic simulation fallback.
- **Frontend (`src/`)**: Next.js 16 (App Router, TypeScript, Tailwind CSS v4, Framer Motion, MapLibre GL JS + OpenStreetMap).
- **Backend (`backend/`)**: Express.js + TypeScript MVC REST API with **MongoDB Atlas (Mongoose)**, **JWT + bcrypt** authentication, **OpenRouteService V2** driving routes, **Multer + Cloudinary** image upload, **Zod** validation, and **Gemini Vision AI** (`gemini-2.0-flash`) with automatic simulation fallback.

```text
ecocycle-ai/
├── backend/                 # Express.js MVC API (Render-ready)
│   ├── src/
│   │   ├── config/          # env.ts, db.ts (MongoDB Atlas with retry)
│   │   ├── controllers/     # auth, pickup, wallet, scan, bin
│   │   ├── middleware/      # JWT auth, Multer upload, errorHandler
│   │   ├── models/          # User, Pickup, WalletLedger, SmartBin
│   │   ├── routes/          # /api/health, /api/auth, /api/pickups, /api/wallet, /api/scan, /api/bins
│   │   ├── services/        # geminiService.ts
│   │   └── utils/           # asyncHandler.ts
│   ├── .env.example
│   └── package.json
├── src/                     # Next.js 16 App Router Frontend (Vercel-ready)
├── render.yaml              # Render Blueprint for backend
└── .env.example
```

## Key Features
- **Uber-Style Google Maps Tracking** (`/customer`, `/customer/tracking`): Official `@googlemaps/js-api-loader` SDK with Light themes, Dhaka neighborhoods, live user location dot, moving recycler markers, ETA bubble, and interactive Dhaka vector fallback.
- **Uber-Style OpenStreetMap & OpenRouteService Tracking** (`/customer`, `/customer/tracking`): MapLibre GL JS + OpenStreetMap raster tiles with backend-proxied OpenRouteService V2 driving routes, live ETA/distance, moving recycler markers, and interactive Dhaka vector fallback.
- **AI Camera Mode** (`/customer/scanner`): Live camera / image upload scan detecting `PET Plastic` (`22 BDT/kg`), estimated weight, expected earnings, and recycle score.
- **JWT + bcrypt Authentication** (`/auth/login`, `/auth/register`): Role-based access (`customer`, `recycler`, `admin`) where new signups always start as `customer`.
- **Pickup & Smart Bin CRUD + Simulated bKash Wallet** (`/api/pickups`, `/api/bins`, `/api/wallet/withdraw`).
- **Bangla / English i18n**: Persistent `en` / `bn` switching and optional Bangla numerals (`০১২৩`).

## Local Setup

### 1. Backend (`backend/`)
```bash
cd backend
pnpm install
cp .env.example .env
```
Fill in `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/ecocycle_ai?retryWrites=true&w=majority
JWT_SECRET=your_random_32_char_secret
CORS_ORIGINS=http://localhost:3000
GEMINI_API_KEY=your_gemini_api_key
OPENROUTESERVICE_API_KEY=your_openrouteservice_api_key
```
Run the backend:
```bash
pnpm dev
```
Verify `http://localhost:5000/api/health`.

### 2. Frontend (root)
```bash
pnpm install
cp .env.example .env.local
```
Set `NEXT_PUBLIC_BACKEND_URL=http://localhost:5000` in `.env.local` (leave empty to run in offline Demo Mode), then run:
```bash
pnpm dev
```
Open `http://localhost:3000`.

## Deployment

### Deploy Backend to Render
1. Push this repository to GitHub.
2. In Render, create a new **Web Service** (or use `render.yaml` Blueprint) pointing to this repo with **Root Directory** = `backend`.
3. Build Command: `pnpm install && pnpm build`
4. Start Command: `pnpm start`
5. Health Check Path: `/api/health`
6. Add Environment Variables: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=7d`, `CORS_ORIGINS=https://your-vercel-domain.vercel.app`, `GEMINI_API_KEY`.
6. Add Environment Variables: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=15m`, `JWT_REFRESH_SECRET`, `JWT_REFRESH_EXPIRES_IN=7d`, `CORS_ORIGINS=https://your-vercel-domain.vercel.app`, `OPENROUTESERVICE_API_KEY`, `GEMINI_API_KEY`, `CLOUDINARY_*`.

### Deploy Frontend to Vercel
1. Import the repository in Vercel with Root Directory `ecocycle-ai` (or repo root if `ecocycle-ai` is the repo root).
2. Add Environment Variables:
   - `NEXT_PUBLIC_BACKEND_URL=https://your-render-service.onrender.com`
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_restricted_maps_key`
3. Deploy.

> **Security Note:** Never commit `.env` or `.env.local`. Restrict your Google Maps key by HTTP referrer and to Maps JavaScript + Directions APIs only. Keep `MONGODB_URI`, `JWT_SECRET`, and `GEMINI_API_KEY` server-only.
> **Security Note:** Never commit `.env` or `.env.local`. Keep `MONGODB_URI`, `JWT_SECRET`, `OPENROUTESERVICE_API_KEY`, `GEMINI_API_KEY`, and `CLOUDINARY_*` server-only.
