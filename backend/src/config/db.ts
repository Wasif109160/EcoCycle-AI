import mongoose from "mongoose";
import { env } from "./env.js";

let isConnected = false;

export function getDbStatus(): { connected: boolean; readyState: number; host?: string } {
  return {
    connected: mongoose.connection.readyState === 1,
    readyState: mongoose.connection.readyState,
    host: mongoose.connection.host || undefined,
  };
}

/**
 * Connect to MongoDB Atlas with exponential backoff retry handling.
 */
export async function connectDB(maxRetries = 5, baseDelayMs = 2000): Promise<boolean> {
  if (!env.mongodbUri) {
    console.warn("[MongoDB] MONGODB_URI is not set. Running in offline/demo API mode.");
    return false;
  }

  if (isConnected && mongoose.connection.readyState === 1) {
    return true;
  }

  mongoose.connection.on("disconnected", () => {
    isConnected = false;
    console.warn("[MongoDB] Disconnected from MongoDB Atlas.");
  });

  mongoose.connection.on("error", (err) => {
    console.error("[MongoDB] Connection error:", err.message);
  });

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      await mongoose.connect(env.mongodbUri, {
        maxPoolSize: 10,
        minPoolSize: 2,
        connectTimeoutMS: 10000,
        serverSelectionTimeoutMS: 8000,
        socketTimeoutMS: 45000,
      });
      isConnected = true;
      console.log(`[MongoDB] Connected to Atlas host: ${mongoose.connection.host}`);
      return true;
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.error(`[MongoDB] Attempt ${attempt}/${maxRetries} failed: ${msg}`);
      if (attempt < maxRetries) {
        const delay = baseDelayMs * Math.pow(2, attempt - 1);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  console.error("[MongoDB] All connection attempts failed.");
  return false;
}

export async function disconnectDB(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    isConnected = false;
  }
}
