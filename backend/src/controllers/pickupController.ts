import type { Response } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import { Pickup } from "../models/Pickup.js";
import { getDbStatus } from "../config/db.js";
import type { AuthenticatedRequest } from "../middleware/auth.js";

const CreatePickupSchema = z.object({
  material: z.string().trim().min(2).max(80),
  estimatedKg: z.number().positive().max(5000),
  address: z.string().trim().min(5).max(300),
  zone: z.string().trim().min(2).max(100).optional(),
  notes: z.string().trim().max(500).optional(),
  imageUrl: z.string().trim().optional(),
});

const UpdatePickupSchema = z.object({
  status: z
    .enum(["pending", "assigned", "in_transit", "verified", "completed", "cancelled"])
    .optional(),
  verifiedKg: z.number().min(0).max(5000).optional(),
  payoutBdt: z.number().min(0).optional(),
  notes: z.string().trim().max(500).optional(),
});

export async function listPickups(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!getDbStatus().connected) {
    res.status(503).json({ error: "Database is not connected." });
    return;
  }

  const role = req.user?.role;
  const userId = req.user?.sub;

  let filter: Record<string, unknown> = {};
  if (role === "customer") {
    filter = { customerId: userId };
  } else if (role === "recycler") {
    filter = { $or: [{ status: "pending" }, { recyclerId: userId }] };
  }

  const pickups = await Pickup.find(filter).sort({ createdAt: -1 }).limit(100);
  res.json({ pickups });
}

export async function createPickup(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!getDbStatus().connected) {
    res.status(503).json({ error: "Database is not connected." });
    return;
  }

  const parsed = CreatePickupSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid pickup payload." });
    return;
  }

  const pickup = await Pickup.create({
    customerId: req.user?.sub,
    material: parsed.data.material,
    estimatedKg: parsed.data.estimatedKg,
    address: parsed.data.address,
    zone: parsed.data.zone || "Dhanmondi 27, Dhaka",
    notes: parsed.data.notes,
    imageUrl: parsed.data.imageUrl,
  });

  res.status(201).json({ pickup });
}

export async function getPickupById(req: AuthenticatedRequest, res: Response): Promise<void> {
  const id = String(req.params.id);
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ error: "Invalid pickup ID." });
    return;
  }
  const pickup = await Pickup.findById(id);
  if (!pickup) {
    res.status(404).json({ error: "Pickup not found." });
    return;
  }
  if (req.user?.role === "customer" && String(pickup.customerId) !== req.user.sub) {
    res.status(403).json({ error: "Access denied." });
    return;
  }
  res.json({ pickup });
}

export async function updatePickup(req: AuthenticatedRequest, res: Response): Promise<void> {
  const id = String(req.params.id);
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ error: "Invalid pickup ID." });
    return;
  }

  const parsed = UpdatePickupSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid update payload." });
    return;
  }

  const pickup = await Pickup.findById(id);
  if (!pickup) {
    res.status(404).json({ error: "Pickup not found." });
    return;
  }

  if (req.user?.role === "customer") {
    if (String(pickup.customerId) !== req.user.sub) {
      res.status(403).json({ error: "Access denied." });
      return;
    }
    if (parsed.data.status && parsed.data.status !== "cancelled") {
      res.status(403).json({ error: "Customers can only cancel their own pickup." });
      return;
    }
  }

  if (req.user?.role === "recycler" && parsed.data.status === "assigned" && !pickup.recyclerId) {
    pickup.recyclerId = new mongoose.Types.ObjectId(req.user.sub);
  }

  if (parsed.data.status !== undefined) pickup.status = parsed.data.status;
  if (parsed.data.verifiedKg !== undefined) pickup.verifiedKg = parsed.data.verifiedKg;
  if (parsed.data.payoutBdt !== undefined) pickup.payoutBdt = parsed.data.payoutBdt;
  if (parsed.data.notes !== undefined) pickup.notes = parsed.data.notes;

  await pickup.save();
  res.json({ pickup });
}

export async function deletePickup(req: AuthenticatedRequest, res: Response): Promise<void> {
  const id = String(req.params.id);
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ error: "Invalid pickup ID." });
    return;
  }
  const pickup = await Pickup.findById(id);
  if (!pickup) {
    res.status(404).json({ error: "Pickup not found." });
    return;
  }
  if (req.user?.role !== "admin" && String(pickup.customerId) !== req.user?.sub) {
    res.status(403).json({ error: "Access denied." });
    return;
  }

  await pickup.deleteOne();
  res.json({ deleted: true, id });
}
