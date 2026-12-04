import express from "express";
import cors from "cors";
import compression from "compression";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { env } from "./config/env.js";
import healthRouter from "./routes/health.js";
import authRouter from "./routes/auth.js";
import pickupsRouter from "./routes/pickups.js";
import walletRouter from "./routes/wallet.js";
import scanRouter from "./routes/scan.js";
import binsRouter from "./routes/bins.js";
import uploadRouter from "./routes/upload.js";
import routesRouter from "./routes/routes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(compression());
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || env.corsOrigins.includes(origin) || env.corsOrigins.includes("*")) {
          callback(null, true);
          return;
        }
        callback(new Error("CORS origin not allowed"));
      },
      credentials: true,
    })
  );
  app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));
  app.use(express.json({ limit: "6mb" }));
  app.use(express.urlencoded({ extended: true }));

  app.use(
    "/api/",
    rateLimit({
      windowMs: 60 * 1000,
      max: 120,
      standardHeaders: true,
      legacyHeaders: false,
    })
  );

  app.get("/", (_req, res) => {
    res.json({
      name: "EcoCycle AI Express API",
      status: "running",
      health: "/api/health",
    });
  });

  app.use("/api/health", healthRouter);
  app.use("/api/auth", authRouter);
  app.use("/api/pickups", pickupsRouter);
  app.use("/api/wallet", walletRouter);
  app.use("/api/scan", scanRouter);
  app.use("/api/bins", binsRouter);
  app.use("/api/upload", uploadRouter);
  app.use("/api/routes", routesRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
