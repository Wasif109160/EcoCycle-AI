import crypto from "node:crypto";
import type { Response } from "express";
import { z } from "zod";
import { User } from "../models/User.js";
import { getDbStatus } from "../config/db.js";
import {
  signAuthToken,
  signRefreshToken,
  verifyRefreshToken,
  type AuthenticatedRequest,
} from "../middleware/auth.js";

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

const RefreshSchema = z.object({
  refreshToken: z.string().min(10),
});

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function formatUser(user: {
  _id: unknown;
  fullName: string;
  email: string;
  role: string;
  zone: string;
  lang: string;
  walletBalanceBdt: number;
}) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    zone: user.zone,
    lang: user.lang,
    walletBalanceBdt: user.walletBalanceBdt,
  };
}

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

  const payload = { sub: String(user._id), email: user.email, role: user.role };
  const token = signAuthToken(payload);
  const refreshToken = signRefreshToken(payload);
  user.refreshTokenHash = hashToken(refreshToken);
  await user.save();

  res.status(201).json({
    token,
    refreshToken,
    user: formatUser(user),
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

  const payload = { sub: String(user._id), email: user.email, role: user.role };
  const token = signAuthToken(payload);
  const refreshToken = signRefreshToken(payload);
  user.refreshTokenHash = hashToken(refreshToken);
  await user.save();

  res.json({
    token,
    refreshToken,
    user: formatUser(user),
  });
}

export async function refresh(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (!getDbStatus().connected) {
    res.status(503).json({ error: "Database is not connected." });
    return;
  }

  const parsed = RefreshSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Valid refreshToken is required." });
    return;
  }

  try {
    const decoded = verifyRefreshToken(parsed.data.refreshToken);
    const user = await User.findById(decoded.sub).select("+refreshTokenHash");
    if (!user || user.refreshTokenHash !== hashToken(parsed.data.refreshToken)) {
      res.status(401).json({ error: "Invalid or revoked refresh token." });
      return;
    }

    const payload = { sub: String(user._id), email: user.email, role: user.role };
    const token = signAuthToken(payload);
    const newRefreshToken = signRefreshToken(payload);
    user.refreshTokenHash = hashToken(newRefreshToken);
    await user.save();

    res.json({ token, refreshToken: newRefreshToken });
  } catch {
    res.status(401).json({ error: "Invalid or expired refresh token." });
  }
}

export async function logout(req: AuthenticatedRequest, res: Response): Promise<void> {
  if (getDbStatus().connected && req.user?.sub) {
    await User.findByIdAndUpdate(req.user.sub, { refreshTokenHash: null });
  }
  res.json({ ok: true, message: "Logged out successfully." });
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

  res.json({ user: formatUser(user) });
}
