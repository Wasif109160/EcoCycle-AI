import { Router } from "express";
import { getDbStatus } from "../config/db.js";

const router = Router();

router.get("/", (_req, res) => {
  const db = getDbStatus();
  res.status(200).json({
    ok: true,
    service: "ecocycle-ai-backend",
    database: db.connected ? "connected" : "disconnected",
    readyState: db.readyState,
    timestamp: new Date().toISOString(),
  });
});

export default router;
