import { Router } from "express";
import { createBin, listBins, updateBin } from "../controllers/binController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(listBins));
router.post("/", requireAuth, requireRole("admin"), asyncHandler(createBin));
router.patch("/:id", requireAuth, requireRole("admin", "recycler"), asyncHandler(updateBin));

export default router;
