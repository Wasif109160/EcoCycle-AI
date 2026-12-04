import { Router } from "express";
import { getLedger, withdraw } from "../controllers/walletController.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(requireAuth);

router.get("/ledger", asyncHandler(getLedger));
router.post("/withdraw", asyncHandler(withdraw));

export default router;
