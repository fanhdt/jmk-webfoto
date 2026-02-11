import AdminRoute from "@/components/AdminRoutes";
import AdminDashboard from "@/components/templates/AdminDashboard";

export default function AdminPage() {
  return (
    <AdminRoute>
      <AdminDashboard />
    </AdminRoute>
  );
}
