import ProtectedRoute from "@/components/ProtectedRoutes";
import ProfilePage from "@/components/templates/ProfilePages";

export default function Profile() {
  return (
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  );
}
