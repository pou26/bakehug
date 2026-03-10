import { useState } from "react";
import { useAdminAuth } from "../context/AdminAuthContext";
import "../styles/AdminLogin.css";


function AdminLogin() {
  const { login } = useAdminAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.email || !form.password)
      return setError("Please enter email and password.");

    setError("");
    setLoading(true);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/admin/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      login(data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="bh-admin-login-page">
      <div className="bh-admin-login-card">
        <div className="bh-admin-login-brand">
          <h1>Bake<span>Hug</span></h1>
          <p>Admin Panel</p>
        </div>

        <div className="bh-admin-login-form">
          <div className="bh-admin-login-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="admin@bakehug.com"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              onKeyDown={handleKey}
            />
          </div>

          <div className="bh-admin-login-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) =>
                setForm((p) => ({ ...p, password: e.target.value }))
              }
              onKeyDown={handleKey}
            />
          </div>

          {error && <p className="bh-admin-login-error">⚠️ {error}</p>}

          <button
            className="bh-admin-login-btn"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In →"}
          </button>
        </div>

        <p className="bh-admin-login-footer">
          BakeHug Admin • Restricted Access
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
