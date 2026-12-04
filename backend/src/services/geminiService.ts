import { z } from "zod";
import { env } from "../config/env.js";

const PRICE_TABLE_BDT_PER_KG: Record<string, number> = {
  "PET Plastic": 22,
  "Aluminum Cans": 115,
  Cardboard: 14,
  "E-Waste": 180,
  "Glass Bottles": 9,
  Paper: 16,
};

export const VisionSchema = z.object({
  material: z.string().min(1),
  confidence: z.number().min(0).max(100),
  estimatedKg: z.number().positive().max(1000),
  contamination: z.number().min(0).max(100),
  notes: z.string().optional(),
});

export function computeValuation(
  raw: z.infer<typeof VisionSchema>,
  mode: "live" | "simulation",
  reason?: string
) {
  const pricePerKgBdt = PRICE_TABLE_BDT_PER_KG[raw.material] ?? 18;
  const expectedEarningsBdt = Number((raw.estimatedKg * pricePerKgBdt).toFixed(2));
  return {
    ...raw,
    pricePerKgBdt,
    expectedEarningsBdt,
    mode,
    reason,
  };
}

export function simulationFallback(reason: string) {
  return computeValuation(
    {
      material: "PET Plastic",
      confidence: 98,
      estimatedKg: 0.42,
      contamination: 1.2,
      notes: "Clear PET bottle detected (simulation fallback).",
    },
    "simulation",
    reason
  );
}

async function fetchGeminiWithTimeout(
  url: string,
  body: string,
  timeoutMs = 15000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function analyzeWasteImage(base64: string, mimeType: string) {
  if (!env.geminiApiKey) {
    return simulationFallback("GEMINI_API_KEY not configured on backend.");
  }

  const prompt =
    'Identify the primary recyclable waste item in this image. Return ONLY valid JSON with exact keys: {"material": string, "confidence": number (0-100), "estimatedKg": number, "contamination": number (0-100), "notes": string}.';

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
    env.geminiApiKey
  )}`;

  const payload = JSON.stringify({
    contents: [
      {
        parts: [
          { text: prompt },
          { inline_data: { mime_type: mimeType, data: base64 } },
        ],
      },
    ],
    generationConfig: { responseMimeType: "application/json" },
  });

  const maxAttempts = 2;
  let lastError = "Vision API error";

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetchGeminiWithTimeout(url, payload, 15000);
      if (!res.ok) {
        throw new Error(`Gemini error ${res.status}`);
      }
      const json = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error("Empty Gemini response");

      const raw = JSON.parse(text);
      const parsed = VisionSchema.safeParse(raw);
      if (!parsed.success) {
        return simulationFallback("Gemini returned invalid schema; using simulation fallback.");
      }
      return computeValuation(parsed.data, "live");
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Vision API error";
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 800 * attempt));
      }
    }
  }

  return simulationFallback(lastError);
}
