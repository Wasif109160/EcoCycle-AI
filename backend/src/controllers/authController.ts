import type { Response } from "express";
import { z } from "zod";
import { User } from "../models/User.js";
import { getDbStatus } from "../config/db.js";
import { signAuthToken, type AuthenticatedRequest } from "../middleware/auth.js";

const RegisterSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(6).max(128),
  phone: z.string().trim().optional(),
  zone: z.string().trim().optional(),
});

const LoginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(6).max(128),
});

export async function register(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!getDbStatus().connected) {
    res.status(503).json({ error: "Database is not connected." });
    return;
  }

  const parsed = RegisterSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid input." });
    return;
  }

  const existing = await User.findOne({ email: parsed.data.email });
  if (existing) {
    res.status(409).json({ error: "An account with this email already exists." });
    return;
  }

  // Security: new signups are ALWAYS assigned role "customer"
  const user = await User.create({
    fullName: parsed.data.fullName,
    email: parsed.data.email,
    passwordHash: parsed.data.password,
    role: "customer",
    phone: parsed.data.phone,
    zone: parsed.data.zone || "Dhanmondi 27, Dhaka",
  });

  const token = signAuthToken({
    sub: String(user._id),
    email: user.email,
    role: user.role,
  });

  res.status(201).json({
    token,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      zone: user.zone,
      lang: user.lang,
      walletBalanceBdt: user.walletBalanceBdt,
    },
  });
}

export async function login(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!getDbStatus().connected) {
    res.status(503).json({ error: "Database is not connected." });
    return;
  }

  const parsed = LoginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid credentials." });
    return;
  }

  const user = await User.findOne({ email: parsed.data.email }).select("+passwordHash");
  if (!user) {
    res.status(401).json({ error: "Invalid email or password." });
    return;
  }

  const match = await user.comparePassword(parsed.data.password);
  if (!match) {
    res.status(401).json({ error: "Invalid email or password." });
    return;
  }

  const token = signAuthToken({
    sub: String(user._id),
    email: user.email,
    role: user.role,
  });

  res.json({
    token,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      zone: user.zone,
      lang: user.lang,
      walletBalanceBdt: user.walletBalanceBdt,
    },
  });
}

export async function getProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!getDbStatus().connected) {
    res.status(503).json({ error: "Database is not connected." });
    return;
  }

  const user = await User.findById(req.user?.sub);
  if (!user) {
    res.status(404).json({ error: "User not found." });
    return;
  }

  res.json({
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      zone: user.zone,
      lang: user.lang,
      walletBalanceBdt: user.walletBalanceBdt,
    },
  });
}
