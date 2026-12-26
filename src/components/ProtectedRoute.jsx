import { Navigate, Outlet, useLocation } from "react-router";
import Loading from "./Loading";
import { useAuth } from "../contexts/AuthContext";

function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loading message="로그인 확인 중..." />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

export default ProtectedRoute;