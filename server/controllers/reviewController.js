import Review from "../models/reviewModel.js";


// GET pending reviews (not yet approved)
export const getPendingReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ isApproved: false }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/reviews — submit a review (pending approval)
export const submitReview = async (req, res) => {
  try {
    const { name, city, rating, review } = req.body;

    if (!name || !rating || !review) {
      return res.status(400).json({ message: "Name, rating and review are required" });
    }

    const newReview = await Review.create({
      name,
      city: city || "",
      rating: Number(rating),
      review,
      image: req.file ? `/images/${req.file.filename}` : "",
      isApproved: false,
    });

    res.status(201).json({
      success: true,
      message: "Review submitted! It will appear after approval.",
      review: newReview,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET /api/reviews — get all approved reviews (public)
export const getApprovedReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ isApproved: true }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PATCH /api/reviews/:id/approve — approve a review (admin)
export const approveReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    );
    if (!review) return res.status(404).json({ message: "Review not found" });
    res.json({ success: true, review });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/reviews/:id — delete a review (admin)
export const deleteReview = async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Review deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
