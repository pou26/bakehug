import { createContext, useContext, useState } from "react";

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [token, setToken] = useState(
    () => sessionStorage.getItem("bh_admin_token") || null
  );

  const login = (t) => {
    sessionStorage.setItem("bh_admin_token", t);
    setToken(t);
  };

  const logout = () => {
    sessionStorage.removeItem("bh_admin_token");
    setToken(null);
  };

  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};

  return (
    <AdminAuthContext.Provider value={{ token, login, logout, authHeader, isLoggedIn: !!token }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
