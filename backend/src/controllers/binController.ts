import type { Request, Response } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { SmartBin } from "../models/SmartBin.js";
import { getDbStatus } from "../config/db.js";

const CreateBinSchema = z.object({
  code: z.string().trim().min(2).max(40),
  location: z.string().trim().min(2).max(160),
  material: z.string().trim().min(2).max(80),
  fillPct: z.number().min(0).max(100),
  status: z.string().trim().optional(),
  lat: z.number(),
  lng: z.number(),
});

const UpdateBinSchema = z.object({
  fillPct: z.number().min(0).max(100).optional(),
  status: z.string().trim().max(60).optional(),
});

export async function listBins(_req: Request, res: Response): Promise<void> {
  if (!getDbStatus().connected) {
    res.status(503).json({ error: "Database is not connected." });
    return;
  }
  const bins = await SmartBin.find().sort({ fillPct: -1 });
  res.json({ bins });
}

export async function createBin(req: Request, res: Response): Promise<void> {
  if (!getDbStatus().connected) {
    res.status(503).json({ error: "Database is not connected." });
    return;
  }
  const parsed = CreateBinSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid bin data." });
    return;
  }
  const bin = await SmartBin.create(parsed.data);
  res.status(201).json({ bin });
}

export async function updateBin(req: Request, res: Response): Promise<void> {
  const id = String(req.params.id);
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ error: "Invalid bin ID." });
    return;
  }
  const parsed = UpdateBinSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid bin update." });
    return;
  }
  const bin = await SmartBin.findByIdAndUpdate(id, parsed.data, { new: true });
  if (!bin) {
    res.status(404).json({ error: "Smart bin not found." });
    return;
  }
  res.json({ bin });
}
