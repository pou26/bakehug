import { AdminAuthProvider, useAdminAuth } from "../context/AdminAuthContext";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";

function AdminGate() {
  const { isLoggedIn } = useAdminAuth();
  return isLoggedIn ? <AdminDashboard /> : <AdminLogin />;
}

function AdminPage() {
  return (
    <AdminAuthProvider>
      <AdminGate />
    </AdminAuthProvider>
  );
}

export default AdminPage;
