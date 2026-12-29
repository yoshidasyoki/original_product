import { createPath, Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated, isLoading, justLoggedOut } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <p>読み込み中...</p>;
  }

  if (!isAuthenticated) {
    // ログアウト時は Header でトップページへ遷移する
    if (justLoggedOut) {
      return <Navigate to="/" />;
    }

    return <Navigate to="/login" state={{ from: createPath(location) }} replace />;
  }

  return <Outlet />;
}
