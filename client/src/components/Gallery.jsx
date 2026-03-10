import { useState, useEffect } from "react";
import "../styles/Gallery.css";

// Duplicate array to create seamless loop
const duplicateItems = (arr) => [...arr, ...arr];

function MarqueeRow({ items, direction = "forward" }) {
  const doubled = duplicateItems(items);

  return (
    <div
      className={`bh-marquee-row bh-marquee-row--${direction}`}
      aria-hidden={direction === "reverse"}
    >
      {doubled.map((item, index) => (
        <div className="bh-gallery-card" key={`${item._id}-${index}`}>
          <img
            src={`${import.meta.env.VITE_API_URL}${item.image}`}
            alt={item.title}
            loading="lazy"
          />
          <div className="bh-gallery-card-overlay">
            <p className="bh-gallery-card-title">{item.title}</p>
            <span className="bh-gallery-card-tag">{item.tag}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// Skeleton placeholders while loading
function SkeletonRow() {
  return (
    <div className="bh-marquee-row">
      {Array.from({ length: 6 }).map((_, i) => (
        <div className="bh-gallery-card loading" key={i} />
      ))}
    </div>
  );
}

function Gallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/api/gallery`
        );
        if (!res.ok) throw new Error("Failed to fetch gallery");
        const data = await res.json();
        setImages(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  // Split images into two rows for dual marquee effect
  const midpoint = Math.ceil(images.length / 2);
  const row1 = images.slice(0, midpoint);
  const row2 = images.slice(midpoint);

  return (
    <section className="bh-gallery">
      {/* Header */}
      <div className="bh-gallery-header">
        <span className="bh-gallery-tag">Our Gallery</span>
        <h2>
          Made with <em>love</em>,<br />photographed with pride.
        </h2>
        <p>
          A peek into our world — fresh batches, golden edges, and moments
          that melt your heart.
        </p>
      </div>

      {/* Marquee */}
      <div className="bh-marquee-wrapper">
        {loading ? (
          <>
            <SkeletonRow />
            <SkeletonRow />
          </>
        ) : error ? (
          <p className="bh-gallery-empty">Could not load gallery. Please try again.</p>
        ) : images.length === 0 ? (
          <p className="bh-gallery-empty">No gallery images yet.</p>
        ) : (
          <>
            <MarqueeRow items={row1.length > 0 ? row1 : images} direction="forward" />
            <MarqueeRow items={row2.length > 0 ? row2 : images} direction="reverse" />
          </>
        )}
      </div>
    </section>
  );
}

export default Gallery;
