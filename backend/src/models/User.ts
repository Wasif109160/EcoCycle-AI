import mongoose, { Schema, type Document } from "mongoose";
import bcrypt from "bcryptjs";

export type UserRole = "customer" | "recycler" | "admin";

export interface IUser extends Document {
  fullName: string;
  email: string;
  passwordHash: string;
  refreshTokenHash?: string | null;
  role: UserRole;
  phone?: string;
  zone: string;
  lang: "en" | "bn";
  walletBalanceBdt: number;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidate: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: { type: String, required: true, select: false },
    refreshTokenHash: { type: String, default: null, select: false },
    role: {
      type: String,
      enum: ["customer", "recycler", "admin"],
      default: "customer",
    },
    phone: { type: String, trim: true },
    zone: { type: String, default: "Dhanmondi 27, Dhaka" },
    lang: { type: String, enum: ["en", "bn"], default: "en" },
    walletBalanceBdt: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

UserSchema.pre("save", async function (next) {
  if (!this.isModified("passwordHash")) return next();
  const salt = await bcrypt.genSalt(12);
  this.passwordHash = await bcrypt.hash(this.passwordHash, salt);
  next();
});

UserSchema.methods.comparePassword = async function (candidate: string): Promise<boolean> {
  return bcrypt.compare(candidate, this.passwordHash);
};

export const User = mongoose.model<IUser>("User", UserSchema);
