import type { Request, Response } from "express";
import { analyzeWasteImage } from "../services/geminiService.js";

export async function scanWaste(req: Request, res: Response): Promise<void> {
  let base64 = "";
  let mimeType = "";

  if (req.file) {
    base64 = req.file.buffer.toString("base64");
    mimeType = req.file.mimetype;
  } else if (req.body?.imageBase64) {
    base64 = String(req.body.imageBase64);
    mimeType = String(req.body.mimeType || "image/jpeg");
  }

  if (!base64) {
    res.status(400).json({ error: "Image file or imageBase64 is required." });
    return;
  }

  const result = await analyzeWasteImage(base64, mimeType);
  res.json(result);
}
