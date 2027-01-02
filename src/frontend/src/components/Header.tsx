import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";

import { useAuth } from "../contexts/AuthContext";
import { useFlashMessage } from "../contexts/FlashMessageContext";
import Button from "./Button";
import Sidebar from "./Sidebar";

export default function Header() {
  const navigate = useNavigate();
  const { showFlashMessage } = useFlashMessage();

  const { user, isAuthenticated, isLoading, isGuest, logout } = useAuth();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // ログアウト処理
  async function handleLogout() {
    setIsLoggingOut(true);

    try {
      await logout();
      showFlashMessage("success", "ログアウトしました");
      navigate("/", { replace: true });
    } catch (error) {
      console.error("ログアウト失敗:", error);
      alert("ログアウトに失敗しました。");
    } finally {
      setIsLoggingOut(false);
    }
  }

  function getGreeting(): string {
    if (!isAuthenticated) {
      return "ようこそ！";
    }

    return `ようこそ、${user?.name}さん`;
  }

  return (
    <>
      <header className="sticky top-0 z-30 bg-theme-700 text-white">
        <div className="flex items-center justify-between h-14 md:h-16 px-3 sm:px-6 md:px-16 gap-2">
          {/* ヘッダー左側 */}
          <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              className="cursor-pointer shrink-0"
            >
              <Menu size={24} />
            </button>

            <div
              className="flex gap-2 items-center justify-center
             text-xs sm:text-sm md:text-base font-medium
             whitespace-nowrap"
            >
              <span>{getGreeting()}</span>
              {isGuest && <span className="text-xs">※ お試し利用中</span>}
            </div>
          </div>

          {/* ヘッダー右側 */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            {!isLoading &&
              (isAuthenticated ? (
                /* ログイン状態 */
                <Button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  borderColor="border-white"
                  bgColor="bg-white"
                  hoverBorderColor="hover:border-gray-200"
                  hoverBgColor="hover:bg-gray-200"
                  textColor="text-gray-800"
                  className="px-3 sm:px-4 md:px-6 py-1.5 text-xs sm:text-sm whitespace-nowrap"
                >
                  {isLoggingOut ? "ログアウト中..." : "ログアウト"}
                </Button>
              ) : (
                /* ゲスト状態 */
                <>
                  <Button
                    to="/login"
                    borderColor="border-white"
                    bgColor="bg-white"
                    hoverBorderColor="hover:border-gray-200"
                    hoverBgColor="hover:bg-gray-200"
                    textColor="text-gray-800"
                    className="px-3 sm:px-4 md:px-6 py-1.5 text-xs sm:text-sm whitespace-nowrap"
                  >
                    ログイン
                  </Button>

                  <Button
                    to="/users/create"
                    borderColor="border-white"
                    bgColor="bg-white"
                    hoverBorderColor="hover:border-gray-200"
                    hoverBgColor="hover:bg-gray-200"
                    textColor="text-gray-800"
                    className="px-3 sm:px-4 md:px-6 py-1.5 text-xs sm:text-sm whitespace-nowrap"
                  >
                    新規作成
                  </Button>
                </>
              ))}
          </div>
        </div>
      </header>

      {/* サイドバー */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}
