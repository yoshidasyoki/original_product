import { useState } from "react";
import { Menu } from "lucide-react";

import Button from "./Button";
import Sidebar from "./Sidebar";

export default function Header() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-theme-700 text-white">
        <div className="flex items-center justify-between h-14 md:h-16 px-3 sm:px-6 md:px-16 gap-2">
          {/* ヘッダー左側 */}
          <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="メニューを開く"
              aria-expanded={isSidebarOpen}
              aria-controls="sidebar"
              className="cursor-pointer shrink-0"
            >
              <Menu size={24} />
            </button>

            <span className="text-xs sm:text-sm md:text-base font-medium whitespace-nowrap">
              <span className="hidden sm:inline">ようこそ、</span>
              ゲストさん
            </span>
          </div>

          {/* ヘッダー右側 */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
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
          </div>
        </div>
      </header>

      {/* サイドバー */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}
