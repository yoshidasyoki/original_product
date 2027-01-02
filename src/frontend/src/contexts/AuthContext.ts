import { createContext, useContext } from "react";
import type { User } from "../types/user";

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  isGuest: boolean;
  isAuthenticated: boolean;
  justLoggedOut: boolean;
  login: (email: string, password: string) => Promise<void>;
  guestLogin: () => Promise<void>;
  logout: () => Promise<void>;
  clearAuth: () => void;
  refreshUser: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | null>(null);

// 各コンポーネントから認証情報を取得する
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
