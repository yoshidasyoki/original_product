import { createPath, Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

type ProtectedRouteProps = {
  requiresRegularUser?: boolean;
};

export default function ProtectedRoute({
  requiresRegularUser = false,
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, justLoggedOut, isGuest } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <p>読み込み中...</p>;
  }

  if (!isAuthenticated) {
    // ログアウト時は Header でトップページへ遷移する
    if (justLoggedOut) {
      return <Navigate to="/" />;
    }

    return (
      <Navigate to="/login" state={{ from: createPath(location) }} replace />
    );
  }

  // ゲストユーザーのアクセスを制限
  if (requiresRegularUser && isGuest) {
    return <Navigate to="/errors/403page" replace />;
  }

  return <Outlet />;
}
