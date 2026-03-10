import { useState } from "react";
import "../styles/ReviewModal.css";

function ReviewModal({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    city: "",
    review: "",
    rating: 0,
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!form.name.trim()) return setError("Please enter your name.");
    if (form.rating === 0) return setError("Please select a star rating.");
    if (!form.review.trim()) return setError("Please write your review.");

    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("city", form.city);
      formData.append("rating", form.rating);
      formData.append("review", form.review);
      if (imageFile) formData.append("image", imageFile);

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/reviews`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to submit review");

      setSuccess(true);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="bh-rmodal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bh-rmodal">
        {success ? (
          /* ── Success state ── */
          <div className="bh-rmodal-success">
            <span className="bh-rmodal-success-icon">🍪</span>
            <h3>Thank you for your love!</h3>
            <p>
              Your review has been submitted and will appear on the site after
              approval. We appreciate your feedback!
            </p>
            <button
              className="bh-rmodal-submit"
              style={{ marginTop: "8px" }}
              onClick={onClose}
            >
              Close
            </button>
          </div>
        ) : (
          <>
            {/* ── Header ── */}
            <div className="bh-rmodal-header">
              <div>
                <h2>Share Your Experience</h2>
                <p>Tell us how your BakeHug treats made you feel 🍫</p>
              </div>
              <button className="bh-rmodal-close" onClick={onClose}>✕</button>
            </div>

            {/* ── Form ── */}
            <div className="bh-rmodal-form">

              {/* Star rating */}
              <div className="bh-rmodal-stars">
                <label>Your Rating *</label>
                <div className="bh-star-picker">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className={`bh-star-pick ${form.rating >= star ? "active" : ""}`}
                      onClick={() => setForm((p) => ({ ...p, rating: star }))}
                      aria-label={`${star} star`}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>

              {/* Name + City */}
              <div className="bh-rmodal-row">
                <div className="bh-rmodal-group">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Priya S."
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="bh-rmodal-group">
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="e.g. Mumbai"
                    value={form.city}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Review text */}
              <div className="bh-rmodal-group">
                <label>Your Review *</label>
                <textarea
                  name="review"
                  placeholder="What did you love about your BakeHug order?"
                  value={form.review}
                  onChange={handleChange}
                />
              </div>

              {/* Photo upload */}
              <div className="bh-rmodal-group">
                <label>Upload a Photo (optional)</label>
                <div className="bh-photo-upload">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                  />
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="bh-photo-preview"
                    />
                  ) : (
                    <div className="bh-photo-upload-inner">
                      <span className="bh-photo-upload-icon">📸</span>
                      <p className="bh-photo-upload-text">
                        Click to upload your cookie photo
                      </p>
                      <p className="bh-photo-upload-hint">
                        JPG, PNG up to 5MB
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {error && <p className="bh-rmodal-error">⚠️ {error}</p>}

              <button
                className="bh-rmodal-submit"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Review 🍪"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ReviewModal;
