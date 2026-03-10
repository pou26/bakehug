import { useState, useEffect, useCallback } from "react";
import { useAdminAuth } from "../context/AdminAuthContext";
import "../styles/Admin.css";

const API = import.meta.env.VITE_API_URL;

// ─── Stat Card ─────────────────────────────────────────────
function StatCard({ icon, value, label }) {
  return (
    <div className="bh-stat-card">
      <div className="bh-stat-icon">{icon}</div>
      <p className="bh-stat-value">{value}</p>
      <p className="bh-stat-label">{label}</p>
    </div>
  );
}

// ─── Stats Section ──────────────────────────────────────────
function StatsSection({ authHeader }) {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch(`${API}/api/admin/stats`, { headers: authHeader })
      .then((r) => r.json())
      .then(setStats)
      .catch(console.error);
  }, []);

  if (!stats) return <p className="bh-admin-loading">Loading stats...</p>;

  return (
    <>
      <p className="bh-admin-page-title">Dashboard</p>
      <p className="bh-admin-page-sub">Welcome back! Here's what's happening at BakeHug.</p>
      <div className="bh-admin-stats">
        <StatCard icon="💰" value={`₹${stats.totalRevenue?.toLocaleString()}`} label="Total Revenue" />
        <StatCard icon="📦" value={stats.totalOrders} label="Total Orders" />
        <StatCard icon="⏳" value={stats.pendingOrders} label="Pending Orders" />
        <StatCard icon="✅" value={stats.deliveredOrders} label="Delivered" />
        <StatCard icon="⭐" value={stats.totalReviews} label="Approved Reviews" />
        <StatCard icon="🕐" value={stats.pendingReviews} label="Pending Reviews" />
        <StatCard icon="🍪" value={stats.totalProducts} label="Products" />
      </div>
    </>
  );
}

// ─── Orders Section ─────────────────────────────────────────
function OrdersSection({ authHeader }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/api/orders`, { headers: authHeader })
      .then((r) => r.json())
      .then((d) => { setOrders(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    await fetch(`${API}/api/orders/${id}/status`, {
      method: "PATCH",
      headers: { ...authHeader, "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setOrders((prev) =>
      prev.map((o) => (o._id === id ? { ...o, status } : o))
    );
  };

  if (loading) return <p className="bh-admin-loading">Loading orders...</p>;

  return (
    <>
      <p className="bh-admin-page-title">Orders</p>
      <p className="bh-admin-page-sub">{orders.length} total orders</p>

      {orders.length === 0 ? (
        <p className="bh-admin-empty">No orders yet.</p>
      ) : (
        <div className="bh-admin-table-wrap">
          <table className="bh-admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Phone</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td><strong>#{o._id.slice(-6).toUpperCase()}</strong></td>
                  <td>
                    <strong>{o.customer?.name}</strong>
                    <br />
                    <span style={{ fontSize: "11px", opacity: 0.5 }}>
                      {o.customer?.address?.slice(0, 30)}...
                    </span>
                  </td>
                  <td>{o.customer?.phone}</td>
                  <td>
                    {o.items?.map((i) => (
                      <div key={i._id} style={{ fontSize: "12px" }}>
                        {i.name} ×{i.quantity}
                      </div>
                    ))}
                  </td>
                  <td><strong>₹{o.totalAmount}</strong></td>
                  <td style={{ textTransform: "uppercase", fontSize: "11px" }}>
                    {o.paymentMethod}
                  </td>
                  <td>
                    <span className={`bh-status ${o.status}`}>
                      {o.status}
                    </span>
                  </td>
                  <td>
                    <select
                      className="bh-admin-select"
                      value={o.status}
                      onChange={(e) => updateStatus(o._id, e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

// ─── Reviews Section ────────────────────────────────────────
function ReviewsSection({ authHeader }) {
  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("pending");

  const fetchReviews = useCallback(async () => {
    const [pendingRes, approvedRes] = await Promise.all([
      fetch(`${API}/api/reviews/pending`, { headers: authHeader }),
      fetch(`${API}/api/reviews`),
    ]);
    setPending(await pendingRes.json());
    setApproved(await approvedRes.json());
    setLoading(false);
  }, [authHeader]);

  useEffect(() => { fetchReviews(); }, []);

  const approve = async (id) => {
    try {
      const response = await fetch(`${API}/api/admin/reviews/${id}/approve`, {
        method: "PUT",
        headers: authHeader,
      });
      if (!response.ok) {
        throw new Error(`Failed to approve review: ${response.status}`);
      }
      fetchReviews();
    } catch (error) {
      console.error("Error approving review:", error);
      alert("Failed to approve review. Please try again.");
    }
  };

  const deleteReview = async (id) => {
    try {
      const response = await fetch(`${API}/api/admin/reviews/${id}`, {
        method: "DELETE",
        headers: authHeader,
      });
      if (!response.ok) {
        throw new Error(`Failed to delete review: ${response.status}`);
      }
      fetchReviews();
    } catch (error) {
      console.error("Error deleting review:", error);
      alert("Failed to delete review. Please try again.");
    }
  };

  const list = tab === "pending" ? pending : approved;
  if (loading) return <p className="bh-admin-loading">Loading reviews...</p>;

  return (
    <>
      <p className="bh-admin-page-title">Reviews</p>
      <div className="bh-admin-section-header">
        <div className="bh-btn-row">
          <button
            className={`bh-admin-btn ${tab === "pending" ? "primary" : ""}`}
            onClick={() => setTab("pending")}
          >
            Pending ({pending.length})
          </button>
          <button
            className={`bh-admin-btn ${tab === "approved" ? "primary" : ""}`}
            onClick={() => setTab("approved")}
          >
            Approved ({approved.length})
          </button>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="bh-admin-empty">No {tab} reviews.</p>
      ) : (
        <div className="bh-admin-reviews-grid">
          {list.map((r) => (
            <div className="bh-admin-review-card" key={r._id}>
              {r.image && (
                <img
                  className="bh-admin-review-img"
                  src={`${API}${r.image}`}
                  alt={r.name}
                />
              )}
              <div className="bh-admin-review-body">
                <p className="bh-admin-review-stars">
                  {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
                </p>
                <p className="bh-admin-review-text">"{r.review}"</p>
                <p className="bh-admin-review-author">{r.name}</p>
                {r.city && <p className="bh-admin-review-city">📍 {r.city}</p>}
                <div className="bh-btn-row" style={{ marginTop: "4px" }}>
                  {!r.isApproved && (
                    <button className="bh-admin-btn approve" onClick={() => approve(r._id)}>
                      ✓ Approve
                    </button>
                  )}
                  <button className="bh-admin-btn delete" onClick={() => deleteReview(r._id)}>
                    🗑 Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

// ─── Products Section ───────────────────────────────────────
function ProductsSection({ authHeader }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", description: "", price: "", category: "cookie" });
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchProducts = async () => {
    const res = await fetch(`${API}/api/products`);
    setProducts(await res.json());
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleAdd = async () => {
    if (!form.name || !form.price || !imageFile) return;
    setSubmitting(true);

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("description", form.description);
    fd.append("price", form.price);
    fd.append("category", form.category);
    fd.append("image", imageFile);

    await fetch(`${API}/api/products`, {
      method: "POST",
      headers: authHeader,
      body: fd,
    });

    setForm({ name: "", description: "", price: "", category: "cookie" });
    setImageFile(null);
    setSubmitting(false);
    fetchProducts();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;
    await fetch(`${API}/api/products/${id}`, {
      method: "DELETE",
      headers: authHeader,
    });
    fetchProducts();
  };

  if (loading) return <p className="bh-admin-loading">Loading products...</p>;

  return (
    <>
      <p className="bh-admin-page-title">Products</p>

      {/* Add form */}
      <div className="bh-admin-form">
        <h3>Add New Product</h3>
        <div className="bh-admin-form-row">
          <div className="bh-admin-form-group">
            <label>Name *</label>
            <input
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Chocolate Chip Cookie"
            />
          </div>
          <div className="bh-admin-form-group">
            <label>Price (₹) *</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
              placeholder="199"
            />
          </div>
        </div>
        <div className="bh-admin-form-row">
          <div className="bh-admin-form-group">
            <label>Description</label>
            <input
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Soft centre · Loaded"
            />
          </div>
          <div className="bh-admin-form-group">
            <label>Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
            >
              <option value="cookie">Cookie</option>
              <option value="cheesecake">Cheesecake</option>
            </select>
          </div>
        </div>
        <div className="bh-admin-form-group">
          <label>Product Image *</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            style={{ color: "rgba(255,246,236,0.6)" }}
          />
        </div>
        <button
          className="bh-admin-btn primary"
          onClick={handleAdd}
          disabled={submitting}
          style={{ alignSelf: "flex-start", padding: "10px 24px" }}
        >
          {submitting ? "Adding..." : "+ Add Product"}
        </button>
      </div>

      {/* Products grid */}
      <div className="bh-admin-products-grid">
        {products.map((p) => (
          <div className="bh-admin-product-card" key={p._id}>
            <img
              className="bh-admin-product-img"
              src={`${API}${p.image}`}
              alt={p.name}
            />
            <div className="bh-admin-product-info">
              <p className="bh-admin-product-name">{p.name}</p>
              <p className="bh-admin-product-price">₹{p.price}</p>
              <p className="bh-admin-product-cat">{p.category}</p>
              <button
                className="bh-admin-btn delete"
                style={{ marginTop: "6px", width: "100%" }}
                onClick={() => handleDelete(p._id)}
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── Gallery Section ────────────────────────────────────────
function GallerySection({ authHeader }) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imageFile, setImageFile] = useState(null);
  const [form, setForm] = useState({ title: "", tag: "cookie" });
  const [submitting, setSubmitting] = useState(false);

  const fetchGallery = async () => {
    const res = await fetch(`${API}/api/gallery`);
    setImages(await res.json());
    setLoading(false);
  };

  useEffect(() => { fetchGallery(); }, []);

  const handleUpload = async () => {
    if (!imageFile || !form.title) return;
    setSubmitting(true);

    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("tag", form.tag);
    fd.append("image", imageFile);

    await fetch(`${API}/api/gallery`, {
      method: "POST",
      headers: authHeader,
      body: fd,
    });

    setImageFile(null);
    setForm({ title: "", tag: "cookie" });
    setSubmitting(false);
    fetchGallery();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this image?")) return;
    await fetch(`${API}/api/gallery/${id}`, {
      method: "DELETE",
      headers: authHeader,
    });
    fetchGallery();
  };

  if (loading) return <p className="bh-admin-loading">Loading gallery...</p>;

  return (
    <>
      <p className="bh-admin-page-title">Gallery</p>

      {/* Upload form */}
      <div className="bh-admin-form">
        <h3>Upload Gallery Image</h3>
        <div className="bh-admin-form-row">
          <div className="bh-admin-form-group">
            <label>Title *</label>
            <input
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="Freshly baked cookies"
            />
          </div>
          <div className="bh-admin-form-group">
            <label>Tag</label>
            <select
              value={form.tag}
              onChange={(e) => setForm((p) => ({ ...p, tag: e.target.value }))}
            >
              <option value="cookie">Cookie</option>
              <option value="cheesecake">Cheesecake</option>
              <option value="packaging">Packaging</option>
              <option value="behind-the-scenes">Behind the Scenes</option>
            </select>
          </div>
        </div>
        <div className="bh-admin-form-group">
          <label>Image *</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            style={{ color: "rgba(255,246,236,0.6)" }}
          />
        </div>
        <button
          className="bh-admin-btn primary"
          onClick={handleUpload}
          disabled={submitting}
          style={{ alignSelf: "flex-start", padding: "10px 24px" }}
        >
          {submitting ? "Uploading..." : "↑ Upload Image"}
        </button>
      </div>

      {/* Gallery grid */}
      <div className="bh-admin-gallery-grid">
        {images.map((img) => (
          <div className="bh-admin-gallery-item" key={img._id}>
            <img src={`${API}${img.image}`} alt={img.title} />
            <div className="bh-admin-gallery-item-overlay">
              <button
                className="bh-admin-btn delete"
                onClick={() => handleDelete(img._id)}
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── Main Admin Dashboard ───────────────────────────────────
function AdminDashboard() {
  const { authHeader, logout } = useAdminAuth();
  const [activeTab, setActiveTab] = useState("stats");
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    fetch(`${API}/api/admin/stats`, { headers: authHeader })
      .then((r) => r.json())
      .then((d) => setPendingCount(d.pendingReviews || 0))
      .catch(() => {});
  }, []);

  const navItems = [
    { id: "stats",    icon: "📊", label: "Dashboard" },
    { id: "orders",   icon: "📦", label: "Orders" },
    { id: "reviews",  icon: "⭐", label: "Reviews", badge: pendingCount },
    { id: "products", icon: "🍪", label: "Products" },
    { id: "gallery",  icon: "🖼️", label: "Gallery" },
  ];

  return (
    <div className="bh-admin">
      {/* Sidebar */}
      <aside className="bh-admin-sidebar">
        <div className="bh-admin-logo">
          <h1>Bake<span>Hug</span></h1>
          <p>Admin Panel</p>
        </div>

        <nav className="bh-admin-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`bh-admin-nav-btn ${activeTab === item.id ? "active" : ""}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {item.badge > 0 && (
                <span className="bh-admin-badge">{item.badge}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="bh-admin-logout">
          <button onClick={logout}>
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="bh-admin-main">
        {activeTab === "stats"    && <StatsSection    authHeader={authHeader} />}
        {activeTab === "orders"   && <OrdersSection   authHeader={authHeader} />}
        {activeTab === "reviews"  && <ReviewsSection  authHeader={authHeader} />}
        {activeTab === "products" && <ProductsSection authHeader={authHeader} />}
        {activeTab === "gallery"  && <GallerySection  authHeader={authHeader} />}
      </main>
    </div>
  );
}

export default AdminDashboard;
