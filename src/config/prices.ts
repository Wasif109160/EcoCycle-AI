export interface MarketRateItem {
  id: string;
  material: string;
  category: "Plastic" | "Paper" | "Metal" | "Glass" | "E-Waste";
  priceBdt: number;
  changePct: number;
  unit: "kg";
  demand: string;
  carbonFactor: number;
}

export const PRICES_LAST_UPDATED = "2026-12-04";

export const SAMPLE_MARKET_RATES: MarketRateItem[] = [
  {
    id: "pet-plastic",
    material: "PET Plastic (Clear Bottles)",
    category: "Plastic",
    priceBdt: 22,
    changePct: 8.5,
    unit: "kg",
    demand: "High",
    carbonFactor: 2.38,
  },
  {
    id: "hdpe-plastic",
    material: "HDPE Plastic (Jugs/Caps)",
    category: "Plastic",
    priceBdt: 28,
    changePct: 4.2,
    unit: "kg",
    demand: "Medium",
    carbonFactor: 2.1,
  },
  {
    id: "cardboard",
    material: "Corrugated Cardboard (OCC)",
    category: "Paper",
    priceBdt: 20,
    changePct: 2.1,
    unit: "kg",
    demand: "High",
    carbonFactor: 1.47,
  },
  {
    id: "paper",
    material: "Newspaper & Office Paper",
    category: "Paper",
    priceBdt: 18,
    changePct: -1.4,
    unit: "kg",
    demand: "Medium",
    carbonFactor: 1.35,
  },
  {
    id: "aluminum",
    material: "Aluminum Beverage Cans",
    category: "Metal",
    priceBdt: 120,
    changePct: 11.4,
    unit: "kg",
    demand: "Very High",
    carbonFactor: 9.1,
  },
  {
    id: "copper",
    material: "Copper Wire & Scrap",
    category: "Metal",
    priceBdt: 680,
    changePct: 6.8,
    unit: "kg",
    demand: "High",
    carbonFactor: 4.5,
  },
  {
    id: "glass",
    material: "Sorted Glass Bottles",
    category: "Glass",
    priceBdt: 15,
    changePct: 1.9,
    unit: "kg",
    demand: "Steady",
    carbonFactor: 0.31,
  },
  {
    id: "ewaste",
    material: "E-Waste (Laptops / PCBs)",
    category: "E-Waste",
    priceBdt: 240,
    changePct: 14.2,
    unit: "kg",
    demand: "Very High",
    carbonFactor: 8.4,
  },
];

export function getBdtRateForMaterial(materialName: string): number {
  const lower = materialName.toLowerCase();
  if (lower.includes("aluminum") || lower.includes("can") || lower.includes("metal")) return 120;
  if (lower.includes("copper")) return 680;
  if (lower.includes("e-waste") || lower.includes("ewaste") || lower.includes("laptop") || lower.includes("pcb") || lower.includes("battery")) return 240;
  if (lower.includes("hdpe")) return 28;
  if (lower.includes("pet") || lower.includes("plastic") || lower.includes("bottle")) return 22;
  if (lower.includes("cardboard") || lower.includes("occ")) return 20;
  if (lower.includes("paper") || lower.includes("newspaper")) return 18;
  if (lower.includes("glass")) return 15;
  return 20;
}
