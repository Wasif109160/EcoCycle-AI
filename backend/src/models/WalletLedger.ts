import mongoose, { Schema, type Document, type Types } from "mongoose";

export interface IWalletLedger extends Document {
  userId: Types.ObjectId;
  pickupId?: Types.ObjectId;
  amountBdt: number;
  rail: "bKash" | "Nagad" | "Rocket" | "EcoWallet";
  type: "earning" | "withdrawal";
  status: "simulated" | "completed";
  createdAt: Date;
}

const WalletLedgerSchema = new Schema<IWalletLedger>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    pickupId: { type: Schema.Types.ObjectId, ref: "Pickup" },
    amountBdt: { type: Number, required: true },
    rail: {
      type: String,
      enum: ["bKash", "Nagad", "Rocket", "EcoWallet"],
      required: true,
    },
    type: {
      type: String,
      enum: ["earning", "withdrawal"],
      required: true,
    },
    status: {
      type: String,
      enum: ["simulated", "completed"],
      default: "simulated",
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const WalletLedger = mongoose.model<IWalletLedger>("WalletLedger", WalletLedgerSchema);
