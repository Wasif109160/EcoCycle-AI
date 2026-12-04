import mongoose, { Schema, type Document } from "mongoose";

export interface ISmartBin extends Document {
  code: string;
  location: string;
  material: string;
  fillPct: number;
  status: string;
  lat: number;
  lng: number;
  createdAt: Date;
  updatedAt: Date;
}

const SmartBinSchema = new Schema<ISmartBin>(
  {
    code: { type: String, required: true, unique: true, trim: true },
    location: { type: String, required: true, trim: true },
    material: { type: String, required: true, trim: true },
    fillPct: { type: Number, required: true, min: 0, max: 100 },
    status: { type: String, default: "Active" },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  { timestamps: true }
);

export const SmartBin = mongoose.model<ISmartBin>("SmartBin", SmartBinSchema);
