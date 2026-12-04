import type { Request, Response } from "express";
import { uploadWasteImage } from "../services/cloudinaryService.js";

export async function uploadImage(req: Request, res: Response): Promise<void> {
  if (!req.file) {
    res.status(400).json({ error: "Image file (field: image) is required." });
    return;
  }

  const uploaded = await uploadWasteImage(req.file.buffer, req.file.mimetype);
  res.status(201).json(uploaded);
}
