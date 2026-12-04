import mongoose, { Schema, type Document, type Types } from "mongoose";

export type PickupStatus =
  | "pending"
  | "assigned"
  | "in_transit"
  | "verified"
  | "completed"
  | "cancelled";

export interface IPickup extends Document {
  customerId: Types.ObjectId;
  recyclerId?: Types.ObjectId;
  material: string;
  estimatedKg: number;
  verifiedKg?: number;
  payoutBdt: number;
  status: PickupStatus;
  address: string;
  zone: string;
  notes?: string;
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PickupSchema = new Schema<IPickup>(
  {
    customerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    recyclerId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    material: { type: String, required: true, trim: true },
    estimatedKg: { type: Number, required: true, min: 0.1, max: 5000 },
    verifiedKg: { type: Number, min: 0, max: 5000 },
    payoutBdt: { type: Number, default: 0, min: 0 },
    status: {
      type: String,
      enum: ["pending", "assigned", "in_transit", "verified", "completed", "cancelled"],
      default: "pending",
      index: true,
    },
    address: { type: String, required: true, trim: true, maxlength: 300 },
    zone: { type: String, default: "Dhanmondi 27, Dhaka", index: true },
    notes: { type: String, trim: true, maxlength: 500 },
    imageUrl: { type: String, trim: true },
  },
  { timestamps: true }
);

export const Pickup = mongoose.model<IPickup>("Pickup", PickupSchema);
