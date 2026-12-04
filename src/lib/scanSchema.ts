import { z } from "zod";
import { getBdtRateForMaterial } from "@/config/prices";

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB

export const VisionModelOutputSchema = z.object({
  material: z.string().min(2).max(80),
  confidence: z.number().min(0).max(100),
  estimatedKg: z.number().min(0.01).max(500),
  contamination: z.number().min(0).max(100),
  notes: z.string().max(240).optional().default(""),
});

export type VisionModelOutput = z.infer<typeof VisionModelOutputSchema>;

export interface ScanApiResponse {
  mode: "live" | "simulation";
  material: string;
  confidence: number;
  estimatedKg: number;
  contamination: number;
  notes: string;
  pricePerKgBdt: number;
  expectedEarningsBdt: number;
  carbonSavedKg: number;
  reason?: string;
}

export function validateImageInput(
  mimeType: string,
  byteLength: number
): { ok: true } | { ok: false; error: string } {
  if (!ALLOWED_IMAGE_TYPES.includes(mimeType as (typeof ALLOWED_IMAGE_TYPES)[number])) {
    return { ok: false, error: "Unsupported image format. Use JPEG, PNG, or WebP." };
  }
  if (byteLength <= 0 || byteLength > MAX_IMAGE_BYTES) {
    return { ok: false, error: "Image must be between 1 byte and 4 MB." };
  }
  return { ok: true };
}

export function computeServerValuation(
  parsed: VisionModelOutput,
  mode: "live" | "simulation",
  reason?: string
): ScanApiResponse {
  const pricePerKgBdt = getBdtRateForMaterial(parsed.material);
  const expectedEarningsBdt = Number((parsed.estimatedKg * pricePerKgBdt).toFixed(2));
  const carbonSavedKg = Number((parsed.estimatedKg * 2.38).toFixed(2));

  return {
    mode,
    material: parsed.material,
    confidence: Math.round(parsed.confidence),
    estimatedKg: Number(parsed.estimatedKg.toFixed(2)),
    contamination: Number(parsed.contamination.toFixed(1)),
    notes: parsed.notes || "",
    pricePerKgBdt,
    expectedEarningsBdt,
    carbonSavedKg,
    reason,
  };
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  ip: string,
  limit = 15,
  windowMs = 60_000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);

  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }

  if (bucket.count >= limit) {
    return { allowed: false, remaining: 0 };
  }

  bucket.count += 1;
  return { allowed: true, remaining: limit - bucket.count };
}
