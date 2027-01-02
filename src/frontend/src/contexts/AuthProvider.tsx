import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";

import {
  login as loginApi,
  guestLogin as guestLoginApi,
  logout as logoutApi,
} from "../api/auth";
import { getLoggedInUser } from "../api/account";
import type { User } from "../types/user";
import { ApiError } from "../api/ApiError";
import { AuthContext } from "./AuthContext";

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [justLoggedOut, setJustLoggedOut] = useState(false);
  const { pathname } = useLocation();

  if (justLoggedOut && pathname === "/") {
    setJustLoggedOut(false);
  }

  // 初回表示時にログイン状態を確認
  useEffect(() => {
    async function fetchUser(): Promise<void> {
      try {
        const response = await getLoggedInUser();
        setUser(response.data);
      } catch (error) {
        setUser(null);

        if (error instanceof ApiError) {
          if (error.response.status !== 401) {
            console.error("ユーザー情報の取得に失敗しました");
          } else {
            console.error(error);
          }
        }
      } finally {
        setIsLoading(false);
      }
    }

    fetchUser();
  }, []);

  // ログイン
  async function login(email: string, password: string): Promise<void> {
    await loginApi(email, password);
    await refreshUser();
  }

  // ゲストログイン
  async function guestLogin(): Promise<void> {
    await guestLoginApi();
    await refreshUser();
  }

  // ログアウト処理
  async function logout(): Promise<void> {
    await logoutApi();
    setJustLoggedOut(true);
    clearAuth();
  }

  // React側の認証情報をクリア
  function clearAuth(): void {
    setUser(null);
  }

  // ログイン中のユーザー情報を再取得
  async function refreshUser(): Promise<void> {
    const response = await getLoggedInUser();
    setUser(response.data);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isGuest: user?.role === "guest",
        isAuthenticated: user !== null,
        justLoggedOut,
        login,
        guestLogin,
        logout,
        clearAuth,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
