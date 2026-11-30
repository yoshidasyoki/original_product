import { createContext, useContext, useEffect, useState } from "react";

import { login as loginApi, logout as logoutApi } from "../api/auth";
import { getLoggedInUser } from "../api/account";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // 初回表示時にログイン状態を確認
  async function fetchUser() {
    try {
      const response = await getLoggedInUser();
      setUser(response.data);
    } catch (error) {
      setUser(null);

      if (error.response?.status !== 401) {
        console.error("ユーザー情報の取得に失敗しました");
      }
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  // ログイン
  async function login(email, password) {
    await loginApi(email, password);

    const response = await getLoggedInUser();
    setUser(response.data);
  }

  // ログアウト処理
  async function logout() {
    await logoutApi();
    clearAuth();
  }

  // React側の認証情報をクリア
  function clearAuth() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: user !== null,
        login,
        logout,
        clearAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// 各コンポーネントから認証情報を取得する
export function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
