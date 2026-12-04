import { Router } from "express";
import { getDirections } from "../controllers/routeController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.post("/directions", asyncHandler(getDirections));

export default router;
