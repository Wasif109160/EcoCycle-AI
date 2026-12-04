import type { Response } from "express";
import { z } from "zod";
import { WalletLedger } from "../models/WalletLedger.js";
import { getDbStatus } from "../config/db.js";
import type { AuthenticatedRequest } from "../middleware/auth.js";

const WithdrawSchema = z.object({
  amountBdt: z.number().positive().max(100000),
  rail: z.enum(["bKash", "Nagad", "Rocket"]),
});

export async function getLedger(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!getDbStatus().connected) {
    res.status(503).json({ error: "Database is not connected." });
    return;
  }
  const entries = await WalletLedger.find({ userId: req.user?.sub })
    .sort({ createdAt: -1 })
    .limit(50);
  res.json({ entries });
}

export async function withdraw(req: AuthenticatedRequest, res: Response): Promise<void> {
  const parsed = WithdrawSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid withdrawal request." });
    return;
  }

  if (!getDbStatus().connected) {
    res.json({
      mode: "demo",
      status: "simulated",
      amountBdt: parsed.data.amountBdt,
      rail: parsed.data.rail,
    });
    return;
  }

  const entry = await WalletLedger.create({
    userId: req.user?.sub,
    amountBdt: -Math.abs(parsed.data.amountBdt),
    rail: parsed.data.rail,
    type: "withdrawal",
    status: "simulated",
  });

  res.status(201).json({
    mode: "live",
    status: entry.status,
    amountBdt: parsed.data.amountBdt,
    rail: parsed.data.rail,
    entryId: entry._id,
  });
}
