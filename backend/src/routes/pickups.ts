import { Router } from "express";
import {
  createPickup,
  deletePickup,
  getPickupById,
  listPickups,
  updatePickup,
} from "../controllers/pickupController.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(requireAuth);

router.get("/", asyncHandler(listPickups));
router.post("/", asyncHandler(createPickup));
router.get("/:id", asyncHandler(getPickupById));
router.patch("/:id", asyncHandler(updatePickup));
router.delete("/:id", asyncHandler(deletePickup));

export default router;
