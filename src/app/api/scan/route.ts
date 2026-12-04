import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  computeServerValuation,
  validateImageInput,
  VisionModelOutputSchema,
} from "@/lib/scanSchema";

const PROMPT =
  'Identify the primary recyclable waste item in this image. Return ONLY valid JSON with exact keys: {"material": string, "confidence": number (0-100), "estimatedKg": number, "contamination": number (0-100), "notes": string}.';

function simulationFallback(reason: string) {
  return computeServerValuation(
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

async function callGeminiVision(apiKey: string, base64: string, mimeType: string) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: PROMPT },
            { inline_data: { mime_type: mimeType, data: base64 } },
          ],
        },
      ],
      generationConfig: { responseMimeType: "application/json" },
    }),
  });
  if (!res.ok) throw new Error(`Gemini error ${res.status}`);
  const json = await res.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Empty Gemini response");
  return JSON.parse(text);
}

async function callOpenAIVision(apiKey: string, base64: string, mimeType: string) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: PROMPT },
            {
              type: "image_url",
              image_url: { url: `data:${mimeType};base64,${base64}` },
            },
          ],
        },
      ],
    }),
  });
  if (!res.ok) throw new Error(`OpenAI error ${res.status}`);
  const json = await res.json();
  const text = json?.choices?.[0]?.message?.content;
  if (!text) throw new Error("Empty OpenAI response");
  return JSON.parse(text);
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many scan requests. Please wait a minute." },
      { status: 429 }
    );
  }

  let base64 = "";
  let mimeType = "";
  let byteLength = 0;

  try {
    const contentType = req.headers.get("content-type") || "";
    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      const file = form.get("file");
      if (!(file instanceof File)) {
        return NextResponse.json({ error: "Missing image file." }, { status: 400 });
      }
      mimeType = file.type;
      const buf = Buffer.from(await file.arrayBuffer());
      byteLength = buf.byteLength;
      base64 = buf.toString("base64");
    } else {
      const body = await req.json();
      if (typeof body?.imageBase64 !== "string" || typeof body?.mimeType !== "string") {
        return NextResponse.json({ error: "Invalid image payload." }, { status: 400 });
      }
      mimeType = body.mimeType;
      const cleanBase64 = body.imageBase64.replace(/^data:image\/\w+;base64,/, "");
      byteLength = Buffer.from(cleanBase64, "base64").byteLength;
      base64 = cleanBase64;
    }
  } catch {
    return NextResponse.json({ error: "Could not parse upload payload." }, { status: 400 });
  }

  const check = validateImageInput(mimeType, byteLength);
  if (!check.ok) {
    return NextResponse.json({ error: check.error }, { status: 400 });
  }

  const apiKey = process.env.VISION_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      simulationFallback("VISION_API_KEY not configured on server."),
      { status: 200 }
    );
  }

  try {
    const provider = (process.env.VISION_PROVIDER || "gemini").toLowerCase();
    const raw =
      provider === "openai"
        ? await callOpenAIVision(apiKey, base64, mimeType)
        : await callGeminiVision(apiKey, base64, mimeType);

    const parsed = VisionModelOutputSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        simulationFallback("Vision model returned malformed JSON; using simulation fallback."),
        { status: 200 }
      );
    }

    return NextResponse.json(computeServerValuation(parsed.data, "live"), { status: 200 });
  } catch {
    return NextResponse.json(
      simulationFallback("Vision API request failed; using simulation fallback."),
      { status: 200 }
    );
  }
}
