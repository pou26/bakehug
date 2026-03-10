import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import {
  submitReview,
  getApprovedReviews,
  getPendingReviews,
  approveReview,
  deleteReview,
} from "../controllers/reviewController.js";

const router = express.Router();

router.get("/", getApprovedReviews);
router.get("/pending", getPendingReviews);
router.post("/", upload.single("image"), submitReview);
router.put("/:id/approve", approveReview);
router.delete("/:id", deleteReview);

export default router;



