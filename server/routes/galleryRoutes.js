import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import {
  uploadGalleryImage,
  getGalleryImages,
  deleteGalleryImage,
} from "../controllers/galleryController.js";

const router = express.Router();

// GET all gallery images
router.get("/", getGalleryImages);

// POST upload a gallery image
router.post("/", upload.single("image"), uploadGalleryImage);

// DELETE a gallery image
router.delete("/:id", deleteGalleryImage);

export default router;
