import { useState, useEffect } from "react";
import ReviewModal from "./ReviewModal";
import "../styles/Reviews.css";

// Render filled/empty stars
function Stars({ rating }) {
  return (
    <div className="bh-review-stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={`bh-star ${s <= rating ? "filled" : ""}`}>
          ★
        </span>
      ))}
    </div>
  );
}

// Get initials for avatar
function getInitials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/reviews`);
        const data = await res.json();
        setReviews(data);
      } catch (err) {
        console.error("Failed to fetch reviews:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  return (
    <section className="bh-reviews" id="reviews">

      {/* Header */}
      <div className="bh-reviews-header">
        <span className="bh-reviews-tag">Customer Love</span>
        <h2>
          Baked with care,<br />
          <em>savoured with joy.</em>
        </h2>
        <p>
          Real words from real cookie lovers. Every bite tells a story.
        </p>
        <button
          className="bh-write-review-btn"
          onClick={() => setShowModal(true)}
        >
          ✍️ Write a Review
        </button>
      </div>

      {/* Masonry Grid */}
      {loading ? (
        <p className="bh-reviews-empty">Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <p className="bh-reviews-empty">
          No reviews yet — be the first to share your experience! 🍪
        </p>
      ) : (
        <div className="bh-reviews-grid">
          {reviews.map((r) => {
            const hasPhoto = !!r.image;
            return (
              <div
                key={r._id}
                className={`bh-review-card ${hasPhoto ? "has-photo" : "no-photo"}`}
              >
                {/* Full background photo */}
                {hasPhoto && (
                  <>
                    <div
                      className="bh-review-bg"
                      style={{
                        backgroundImage: `url(${import.meta.env.VITE_API_URL}${r.image})`,
                      }}
                    />
                    <div className="bh-review-overlay" />
                  </>
                )}

                {/* Content */}
                <div className="bh-review-content">
                  <Stars rating={r.rating} />
                  <p className="bh-review-text">"{r.review}"</p>
                  <div className="bh-review-author">
                    <div className="bh-review-avatar">
                      {getInitials(r.name)}
                    </div>
                    <div className="bh-review-author-info">
                      <p className="bh-review-author-name">{r.name}</p>
                      {r.city && (
                        <p className="bh-review-author-city">📍 {r.city}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Review submission modal */}
      {showModal && (
        <ReviewModal onClose={() => setShowModal(false)} />
      )}
    </section>
  );
}

export default Reviews;
