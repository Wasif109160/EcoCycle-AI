import { v2 as cloudinary } from "cloudinary";
import { env } from "../config/env.js";

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret
  );
}

export async function uploadWasteImage(
  buffer: Buffer,
  mimeType: string
): Promise<{ url: string; publicId?: string; mode: "cloudinary" | "inline-fallback" }> {
  if (!isCloudinaryConfigured()) {
    const base64 = buffer.toString("base64");
    return {
      url: `data:${mimeType};base64,${base64}`,
      mode: "inline-fallback",
    };
  }

  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
  });

  const dataUri = `data:${mimeType};base64,${buffer.toString("base64")}`;
  const result = await cloudinary.uploader.upload(dataUri, {
    folder: "ecocycle-ai/pickups",
    resource_type: "image",
    transformation: [{ quality: "auto", fetch_format: "auto", width: 1280, crop: "limit" }],
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
    mode: "cloudinary",
  };
}
