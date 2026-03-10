import "../styles/Bestseller.css";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

function Cookie() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((item) => item.category === activeFilter);

  return (
    <section className="bh-bestsellers">
<div className="bh-bestsellers-header">
  <span className="bh-tag">Bestsellers</span>
  <h2>The BakeHug <span>Cookie Club</span></h2>
  <p>
    Thick, gooey, bakery-style cookies made with premium chocolate and a
    whole lot of love.
  </p>
</div>

      {/* FILTER BAR */}
      <div className="bh-filter-bar">
        <button
          className={activeFilter === "all" ? "active" : ""}
          onClick={() => setActiveFilter("all")}
        >
          All
        </button>
        <button
          className={activeFilter === "cookie" ? "active" : ""}
          onClick={() => setActiveFilter("cookie")}
        >
          Cookies
        </button>
        <button
          className={activeFilter === "cheesecake" ? "active" : ""}
          onClick={() => setActiveFilter("cheesecake")}
        >
          Cheesecakes
        </button>
      </div>

      <div className="bh-bestsellers-grid">
        {loading ? (
          <p>Loading products...</p>
        ) : (
          filteredProducts.map((item) => (
            <div className="bh-float-card" key={item._id}>
              <div className="bh-float-image">
<img src={`${import.meta.env.VITE_API_URL}${item.image}`} />

              </div>

              <div className="bh-float-content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="bh-float-footer">
                  <span className="bh-price">₹{item.price}</span>
                    <button className="bh-arrow-btn" onClick={() => addToCart(item)}>
                      <ArrowRight size={18} />
                    </button>

                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default Cookie;
