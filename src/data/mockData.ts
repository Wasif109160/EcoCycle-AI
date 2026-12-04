export interface PickupItem {
  id: string;
  material: string;
  category: "Plastic" | "Metal" | "E-Waste" | "Paper" | "Glass";
  weightKg: number;
  payoutBdt: number;
  carbonSavedKg: number;
  status: "En Route" | "Completed" | "Scheduled" | "Verifying";
  date: string;
  recyclerName: string;
  recyclerRating: number;
  etaMinutes?: number;
  address: string;
  purityScore: number;
}

export interface IncomingJob {
  id: string;
  customerName: string;
  address: string;
  distanceKm: number;
  etaMin: number;
  materials: string[];
  estimatedKg: number;
  payoutBdt: number;
  surgeMultiplier: number;
  purityScore: number;
  expiresInSec: number;
  coords: { x: number; y: number };
}

export interface DistrictMetric {
  city: string;
  division: string;
  activeRecyclers: number;
  dailyTons: number;
  diversionRate: number;
  revenueBdt: number;
  carbonOffsetTons: number;
  growthPct: number;
  heatLevel: "high" | "medium" | "low";
  latPct: number;
  lngPct: number;
}

export interface DhakaZone {
  id: string;
  name: string;
  level: "high" | "medium" | "low";
  tonsPerDay: number;
  binFillPct: number;
  activeVans: number;
  xPct: number;
  yPct: number;
}

export interface FraudAlert {
  id: string;
  severity: "Critical" | "High" | "Medium";
  type: "Image Spoofing" | "Weight Anomaly" | "GPS Drift" | "Duplicate Claim";
  account: string;
  location: string;
  confidence: number;
  amountAtRiskBdt: number;
  timestamp: string;
  status: "Open" | "Blocked" | "Cleared";
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  category: "Pickup" | "Payout" | "AI Alert" | "Reward";
  time: string;
  unread: boolean;
}

export const CUSTOMER_PICKUPS: PickupItem[] = [
  {
    id: "ECO-9482",
    material: "PET Plastic Bottles + Aluminum Cans",
    category: "Plastic",
    weightKg: 14.6,
    payoutBdt: 482,
    carbonSavedKg: 34.8,
    status: "En Route",
    date: "Today, 11:20 PM",
    recyclerName: "Tanvir Ahmed",
    recyclerRating: 4.96,
    etaMinutes: 4,
    address: "Road 27, Dhanmondi, Dhaka 1209",
    purityScore: 98.4,
  },
  {
    id: "ECO-9419",
    material: "Old Laptop Battery & Copper Cabling",
    category: "E-Waste",
    weightKg: 6.2,
    payoutBdt: 1450,
    carbonSavedKg: 52.1,
    status: "Completed",
    date: "Yesterday, 4:15 PM",
    recyclerName: "Nusrat Jahan",
    recyclerRating: 4.99,
    address: "Road 27, Dhanmondi, Dhaka 1209",
    purityScore: 99.1,
  },
  {
    id: "ECO-9388",
    material: "Corrugated Cardboard & Newspapers",
    category: "Paper",
    weightKg: 28.0,
    payoutBdt: 560,
    carbonSavedKg: 41.2,
    status: "Completed",
    date: "Nov 28, 2026",
    recyclerName: "Rafiqul Islam",
    recyclerRating: 4.92,
    address: "Road 27, Dhanmondi, Dhaka 1209",
    purityScore: 95.0,
  },
  {
    id: "ECO-9341",
    material: "Sorted Glass Bottles",
    category: "Glass",
    weightKg: 19.5,
    payoutBdt: 290,
    carbonSavedKg: 18.9,
    status: "Completed",
    date: "Nov 24, 2026",
    recyclerName: "Tanvir Ahmed",
    recyclerRating: 4.96,
    address: "Road 27, Dhanmondi, Dhaka 1209",
    purityScore: 97.2,
  },
  {
    id: "ECO-9290",
    material: "Aluminum Cans & Scrap Metal",
    category: "Metal",
    weightKg: 11.4,
    payoutBdt: 1368,
    carbonSavedKg: 64.5,
    status: "Completed",
    date: "Nov 19, 2026",
    recyclerName: "Mahmud Hasan",
    recyclerRating: 4.98,
    address: "Road 27, Dhanmondi, Dhaka 1209",
    purityScore: 99.4,
  },
];

export const INCOMING_JOBS: IncomingJob[] = [
  {
    id: "JOB-771",
    customerName: "Farhana Rahman",
    address: "House 14, Road 11, Banani, Dhaka",
    distanceKm: 1.4,
    etaMin: 4,
    materials: ["PET Plastic", "Aluminum", "Cardboard"],
    estimatedKg: 18.5,
    payoutBdt: 640,
    surgeMultiplier: 1.4,
    purityScore: 97.8,
    expiresInSec: 24,
    coords: { x: 64, y: 38 },
  },
  {
    id: "JOB-772",
    customerName: "Tariqul Islam",
    address: "Sector 7, Uttara, Dhaka",
    distanceKm: 2.3,
    etaMin: 7,
    materials: ["Cardboard", "HDPE Plastic"],
    estimatedKg: 32.0,
    payoutBdt: 720,
    surgeMultiplier: 1.2,
    purityScore: 94.5,
    expiresInSec: 42,
    coords: { x: 35, y: 62 },
  },
  {
    id: "JOB-773",
    customerName: "GreenTech Office Gulshan",
    address: "Gulshan Avenue, Gulshan 2, Dhaka",
    distanceKm: 3.1,
    etaMin: 9,
    materials: ["E-Waste", "Copper Wire"],
    estimatedKg: 44.2,
    payoutBdt: 3450,
    surgeMultiplier: 1.65,
    purityScore: 99.2,
    expiresInSec: 58,
    coords: { x: 76, y: 66 },
  },
];

export const CITY_METRICS: DistrictMetric[] = [
  {
    city: "Dhaka",
    division: "Dhaka",
    activeRecyclers: 185,
    dailyTons: 284.6,
    diversionRate: 84.2,
    revenueBdt: 4285000,
    carbonOffsetTons: 312.4,
    growthPct: 24.8,
    heatLevel: "high",
    latPct: 48,
    lngPct: 52,
  },
  {
    city: "Chattogram",
    division: "Chattogram",
    activeRecyclers: 74,
    dailyTons: 149.2,
    diversionRate: 78.6,
    revenueBdt: 2180000,
    carbonOffsetTons: 254.1,
    growthPct: 31.2,
    heatLevel: "high",
    latPct: 72,
    lngPct: 78,
  },
  {
    city: "Sylhet",
    division: "Sylhet",
    activeRecyclers: 32,
    dailyTons: 68.4,
    diversionRate: 81.9,
    revenueBdt: 980000,
    carbonOffsetTons: 142.8,
    growthPct: 19.4,
    heatLevel: "medium",
    latPct: 28,
    lngPct: 82,
  },
  {
    city: "Rajshahi",
    division: "Rajshahi",
    activeRecyclers: 26,
    dailyTons: 54.5,
    diversionRate: 86.7,
    revenueBdt: 760000,
    carbonOffsetTons: 118.0,
    growthPct: 22.1,
    heatLevel: "low",
    latPct: 36,
    lngPct: 22,
  },
  {
    city: "Khulna",
    division: "Khulna",
    activeRecyclers: 22,
    dailyTons: 49.0,
    diversionRate: 75.4,
    revenueBdt: 650000,
    carbonOffsetTons: 98.7,
    growthPct: 16.9,
    heatLevel: "medium",
    latPct: 74,
    lngPct: 34,
  },
  {
    city: "Barishal",
    division: "Barishal",
    activeRecyclers: 16,
    dailyTons: 34.8,
    diversionRate: 72.8,
    revenueBdt: 420000,
    carbonOffsetTons: 74.3,
    growthPct: 28.5,
    heatLevel: "low",
    latPct: 78,
    lngPct: 54,
  },
];

export const DHAKA_ZONES: DhakaZone[] = [
  { id: "mirpur", name: "Mirpur 10", level: "high", tonsPerDay: 68.4, binFillPct: 91, activeVans: 38, xPct: 30, yPct: 26 },
  { id: "uttara", name: "Uttara Sector 7", level: "medium", tonsPerDay: 42.1, binFillPct: 74, activeVans: 29, xPct: 48, yPct: 14 },
  { id: "gulshan", name: "Gulshan 2", level: "low", tonsPerDay: 36.8, binFillPct: 48, activeVans: 34, xPct: 68, yPct: 34 },
  { id: "dhanmondi", name: "Dhanmondi 27", level: "medium", tonsPerDay: 51.2, binFillPct: 87, activeVans: 31, xPct: 36, yPct: 54 },
  { id: "motijheel", name: "Motijheel", level: "high", tonsPerDay: 74.0, binFillPct: 94, activeVans: 27, xPct: 64, yPct: 68 },
  { id: "old-dhaka", name: "Old Dhaka", level: "high", tonsPerDay: 62.5, binFillPct: 89, activeVans: 26, xPct: 45, yPct: 82 },
];

export const SMART_BINS = [
  { id: "BIN-DHK-01", location: "Dhanmondi Lake Road 27", fillPct: 87, status: "Pickup Recommended", material: "PET & Cans" },
  { id: "BIN-DHK-02", location: "Mirpur 10 Metro Plaza", fillPct: 93, status: "Urgent Dispatch", material: "Mixed Plastic" },
  { id: "BIN-DHK-03", location: "Gulshan 2 Circle", fillPct: 54, status: "Optimal", material: "Paper & E-Waste" },
  { id: "BIN-DHK-04", location: "Uttara Jasimuddin", fillPct: 79, status: "Filling Fast", material: "PET Bottles" },
];

export const MARKETPLACE_PRICES = [
  { material: "PET Plastic (Clear Bottles)", category: "Plastic", priceBdt: 22, changePct: +8.5, unit: "kg", demand: "High" },
  { material: "HDPE Plastic (Jugs/Caps)", category: "Plastic", priceBdt: 28, changePct: +4.2, unit: "kg", demand: "Medium" },
  { material: "Corrugated Cardboard (OCC)", category: "Paper", priceBdt: 20, changePct: +2.1, unit: "kg", demand: "High" },
  { material: "Newspaper & Office Paper", category: "Paper", priceBdt: 18, changePct: -1.4, unit: "kg", demand: "Medium" },
  { material: "Aluminum Beverage Cans", category: "Metal", priceBdt: 120, changePct: +11.4, unit: "kg", demand: "Very High" },
  { material: "Copper Wire & Scrap", category: "Metal", priceBdt: 680, changePct: +6.8, unit: "kg", demand: "High" },
  { material: "Sorted Glass Bottles", category: "Glass", priceBdt: 15, changePct: +1.9, unit: "kg", demand: "Steady" },
  { material: "E-Waste (Laptops / PCBs)", category: "E-Waste", priceBdt: 240, changePct: +14.2, unit: "kg", demand: "Very High" },
];

export const FRAUD_ALERTS: FraudAlert[] = [
  {
    id: "FRD-409",
    severity: "Critical",
    type: "Image Spoofing",
    account: "user_8821_dhk",
    location: "Mirpur, Dhaka",
    confidence: 98.7,
    amountAtRiskBdt: 3400,
    timestamp: "2 mins ago",
    status: "Open",
  },
  {
    id: "FRD-408",
    severity: "High",
    type: "Weight Anomaly",
    account: "fleet_unit_19",
    location: "Agrabad, Chattogram",
    confidence: 94.2,
    amountAtRiskBdt: 1850,
    timestamp: "14 mins ago",
    status: "Open",
  },
  {
    id: "FRD-407",
    severity: "Medium",
    type: "GPS Drift",
    account: "driver_tanvir_04",
    location: "Dhanmondi, Dhaka",
    confidence: 87.1,
    amountAtRiskBdt: 640,
    timestamp: "41 mins ago",
    status: "Cleared",
  },
  {
    id: "FRD-406",
    severity: "Critical",
    type: "Duplicate Claim",
    account: "warehouse_09_ctg",
    location: "Tejgaon, Dhaka",
    confidence: 99.4,
    amountAtRiskBdt: 12400,
    timestamp: "1 hr ago",
    status: "Blocked",
  },
];

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    title: "Recycler Tanvir Ahmed is 4 mins away",
    description: "EcoVan #DHK-402 is approaching Dhanmondi Road 27 for Pickup #ECO-9482.",
    category: "Pickup",
    time: "Just now",
    unread: true,
  },
  {
    id: "n2",
    title: "+৳1,450 Instant bKash Payout Settled",
    description: "Smart scale verified 6.2 kg E-Waste & Copper load (99.1% purity). Credited to bKash.",
    category: "Payout",
    time: "3h ago",
    unread: true,
  },
  {
    id: "n3",
    title: "Smart Bin #BIN-DHK-01 is 87% Full",
    description: "AI predicts overflow in 2 hours at Dhanmondi Lake Road 27. Pickup Recommended.",
    category: "AI Alert",
    time: "5h ago",
    unread: false,
  },
  {
    id: "n4",
    title: "Unlocked: Dhaka Eco Champion Tier",
    description: "You've recycled 412 kg this year (+15% bKash payout boost active).",
    category: "Reward",
    time: "1d ago",
    unread: false,
  },
];

export const AI_SCAN_PRESETS = [
  {
    id: "pet-bottle",
    label: "PET Plastic Bottle (Single)",
    detectedName: "PET Plastic",
    confidence: 98,
    contamination: 1.2,
    estimatedKg: 0.42,
    pricePerKgBdt: 22,
    expectedEarningsBdt: 9.24,
    carbonFactor: 2.38,
    items: [
      { name: "Clear PET Plastic Bottle", pct: 98, kg: 0.42, valueBdt: 9.24, color: "#10B981" },
    ],
  },
  {
    id: "pet-bulk",
    label: "Bulk PET & Aluminum Cans",
    detectedName: "PET + Aluminum",
    confidence: 99,
    contamination: 1.1,
    estimatedKg: 14.6,
    pricePerKgBdt: 33,
    expectedEarningsBdt: 482.0,
    carbonFactor: 2.8,
    items: [
      { name: "Clear PET #1 Bottles", pct: 68, kg: 9.9, valueBdt: 217.8, color: "#10B981" },
      { name: "Aluminum Beverage Cans", pct: 24, kg: 2.1, valueBdt: 252.0, color: "#06B6D4" },
      { name: "HDPE #2 Caps", pct: 8, kg: 0.6, valueBdt: 12.2, color: "#3B82F6" },
    ],
  },
  {
    id: "ewaste-pcb",
    label: "Laptop & E-Waste",
    detectedName: "E-Waste & Li-Ion",
    confidence: 97,
    contamination: 0.5,
    estimatedKg: 2.4,
    pricePerKgBdt: 240,
    expectedEarningsBdt: 576.0,
    carbonFactor: 8.4,
    items: [
      { name: "Laptop Logic Board", pct: 55, kg: 1.3, valueBdt: 360.0, color: "#10B981" },
      { name: "Battery & Copper Cable", pct: 45, kg: 1.1, valueBdt: 216.0, color: "#06B6D4" },
    ],
  },
];

export const SCREEN_DIRECTORY = [
  { title: "Landing Experience", path: "/", group: "Public", desc: "3D Earth, 12M+ kg stats & Bangladesh impact" },
  { title: "Customer Live Map", path: "/customer", group: "Customer", desc: "OpenStreetMap & ORS live tracking & KPIs" },
  { title: "AI Camera Scanner", path: "/customer/scanner", group: "Customer", desc: "Live camera PET scan (22 BDT/kg, 98%)" },
  { title: "Request Pickup", path: "/customer/request", group: "Customer", desc: "Book pickup & AI driver matching" },
  { title: "Emergency 45m Pickup", path: "/emergency", group: "Customer", desc: "Urgent pickup within 45 minutes" },
  { title: "Live Pickup Tracking", path: "/customer/tracking", group: "Customer", desc: "Moving recycler, ETA bubble & route" },
  { title: "Pickup History", path: "/customer/history", group: "Customer", desc: "Verified receipts & digital weights" },
  { title: "EcoWallet (bKash/Nagad)", path: "/customer/wallet", group: "Customer", desc: "Instant BDT payouts & earnings chart" },
  { title: "Dhaka Leaderboard", path: "/customer/rewards", group: "Customer", desc: "Bangladesh Eco Champions & badges" },
  { title: "Carbon Calculator", path: "/customer/carbon", group: "Customer", desc: "Interactive CO₂e & trees saved" },
  { title: "Live Price Marketplace", path: "/marketplace", group: "Customer", desc: "Today's BDT/kg buying prices" },
  { title: "Apartment Management", path: "/apartments", group: "Customer", desc: "Flat tracking, monthly plan & calendar" },
  { title: "AI Eco Assistant", path: "/assistant", group: "Customer", desc: "ChatGPT-style recycling & booking AI" },
  { title: "Community Impact", path: "/community", group: "Customer", desc: "12,400 kg, 1,280 trees, 18,000 homes" },
  { title: "Recycler Live Dispatch", path: "/recycler", group: "Recycler", desc: "Incoming Dhaka requests & Accept/Reject" },
  { title: "AI Route Optimization", path: "/recycler/routes", group: "Recycler", desc: "Multi-stop Dhaka traffic-aware routing" },
  { title: "Incoming Queue", path: "/recycler/requests", group: "Recycler", desc: "Nearby requests & surge BDT payouts" },
  { title: "Income & Analytics", path: "/recycler/earnings", group: "Recycler", desc: "Daily BDT earnings & bKash cashout" },
  { title: "Vehicle Health", path: "/recycler/performance", group: "Recycler", desc: "Battery health, fuel level & van status" },
  { title: "Weight & QR Verify", path: "/recycler/verify", group: "Recycler", desc: "Digital weight, QR & smart scale sync" },
  { title: "Dhaka Waste Heat Map", path: "/admin", group: "Admin", desc: "Red/Yellow/Green Dhaka map & Smart Bins" },
  { title: "City & District Analytics", path: "/admin/analytics", group: "Admin", desc: "64 districts waste & diversion analytics" },
  { title: "Revenue & Subscriptions", path: "/admin/revenue", group: "Admin", desc: "MRR, apartments & partner revenue" },
  { title: "Sustainability Dashboard", path: "/admin/esg", group: "Admin", desc: "National carbon & green impact report" },
  { title: "AI Demand & Pricing", path: "/admin/ai-engine", group: "Admin", desc: "Demand prediction & dynamic BDT pricing" },
  { title: "Fraud Detection", path: "/admin/fraud", group: "Admin", desc: "Image spoofing & weight anomaly guard" },
  { title: "Smart Bins & Hubs", path: "/hubs", group: "Platform", desc: "87% full smart bin alerts & drop-offs" },
  { title: "Notification Center", path: "/notifications", group: "Platform", desc: "Real-time pickup & bKash alerts" },
  { title: "Settings & Preferences", path: "/profile", group: "Platform", desc: "Notifications, Language (BN/EN) & Dark Mode" },
  { title: "Plans & Subscriptions", path: "/pricing", group: "Public", desc: "Household, Apartment & Partner plans" },
  { title: "Onboarding Flow", path: "/onboarding", group: "Public", desc: "3-step Dhaka setup & bKash rail" },
  { title: "Sign In", path: "/auth/login", group: "Public", desc: "Passkey & role demo sign-in" },
  { title: "Create Account", path: "/auth/register", group: "Public", desc: "Customer, Recycler & Apartment signup" },
];
