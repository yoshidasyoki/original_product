import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";

import { login as loginApi, logout as logoutApi } from "../api/auth";
import { getLoggedInUser } from "../api/account";
import type { User } from "../types/user";
import { ApiError } from "../api/ApiError";

type AuthProviderProps = {
  children: ReactNode;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  justLoggedOut: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  clearAuth: () => void;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [justLoggedOut, setJustLoggedOut] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (justLoggedOut && pathname === "/") {
      setJustLoggedOut(false);
    }
  }, [justLoggedOut, pathname]);

  // 初回表示時にログイン状態を確認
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

  useEffect(() => {
    fetchUser();
  }, []);

  // ログイン
  async function login(email: string, password: string): Promise<void> {
    await loginApi(email, password);
    const response = await getLoggedInUser();
    setUser(response.data);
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
        isAuthenticated: user !== null,
        justLoggedOut,
        login,
        logout,
        clearAuth,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// 各コンポーネントから認証情報を取得する
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
