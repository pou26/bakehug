import Gallery from "../models/galleryModel.js";

// Upload a gallery image
export const uploadGalleryImage = async (req, res) => {
  try {
    const { title, tag } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image file is required" });
    }

    const galleryItem = await Gallery.create({
      title,
      tag,
      image: `/images/${req.file.filename}`,
    });

    res.status(201).json(galleryItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all gallery images
export const getGalleryImages = async (req, res) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a gallery image
export const deleteGalleryImage = async (req, res) => {
  try {
    const { id } = req.params;
    await Gallery.findByIdAndDelete(id);
    res.json({ message: "Gallery image deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
