import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

type LocationState = {
  from?: string;
};

export default function GuestRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // ログイン成功後の遷移先を取得
  const state = location.state as LocationState | null;
  const redirectTo = state?.from ?? "/";

  if (isLoading) {
    return <p>読み込み中...</p>;
  }

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
}
