import { Router } from "express";
import { scanWaste } from "../controllers/scanController.js";
import { imageUpload } from "../middleware/upload.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.post("/", imageUpload.single("image"), asyncHandler(scanWaste));

export default router;
