import { NavLink } from "react-router-dom";
import {
  X,
  Home,
  SquarePen,
  BookOpen,
  PiggyBank,
  ChartNoAxesCombined,
  Landmark,
  UserRound,
  ListChecks,
  Settings,
  LockKeyhole,
  UserRoundX,
} from "lucide-react";

import logo from "../assets/images/common/logo.svg";

const learningLinks = [
  {
    title: "カリキュラム一覧",
    to: "/learning/list",
    icon: SquarePen,
  },
  {
    step: "STEP 01",
    title: "積立投資とNISAについて",
    to: "/learning/step1",
    icon: BookOpen,
  },
  {
    step: "STEP 02",
    title: "家計簿管理",
    to: "/learning/step2",
    icon: PiggyBank,
    note: "※ ログインが必要です",
  },
  {
    step: "STEP 03",
    title: "投資シミュレーション",
    to: "/learning/step3",
    icon: ChartNoAxesCombined,
  },
  {
    step: "STEP 04",
    title: "口座開設と商品選択",
    to: "/learning/step4",
    icon: Landmark,
  },
];

const accountLinks = [
  {
    title: "マイページ",
    to: "/mypage",
    icon: UserRound,
  },
  {
    title: "学習状況の編集",
    to: "/mypage/learning",
    icon: ListChecks,
  },
  {
    title: "アカウント情報の編集",
    to: "/mypage/account",
    icon: Settings,
  },
  {
    title: "パスワード変更",
    to: "/mypage/password",
    icon: LockKeyhole,
  },
];

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  // 現在いるページを色付け表示させるため動的にクラス名を生成する
  const linkClassName = ({ isActive }: { isActive: boolean }) => {
    const baseClass =
      "flex items-center gap-4 px-4 py-2.5 rounded-lg transition-colors duration-150";

    return isActive
      ? baseClass + " " + "bg-theme-100 text-theme-700 font-bold"
      : baseClass + " " + "text-gray-600 hover:bg-gray-100";
  };

  return (
    <>
      {/* 背景のオーバーレイ */}
      <div
        onClick={onClose}
        className={`
          fixed top-0 bottom-0 left-0 right-0 z-40 bg-black/50
          transition-opacity duration-300 ease-in-out
          ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
      />

      {/* サイドバー本体 */}
      <aside
        id="sidebar"
        className={`
          fixed top-0 bottom-0 left-0 z-50
          w-[75vw] sm:w-100 max-w-full
          bg-white text-gray-700
          overflow-y-auto px-5 sm:px-8 py-6
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* ロゴ・閉じるボタン */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-5">
          <NavLink to="/" onClick={onClose} className="flex gap-3">
            <img src={logo} alt="sumi" className="w-6 h-auto" />
            <span className="text-theme-700 font-bold text-xl">tsumi</span>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-md hover:bg-gray-100 cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="mt-5">
          {/* トップページ */}
          <NavLink to="/" end onClick={onClose} className={linkClassName}>
            <Home size={18} className="shrink-0" />
            <span className="text-sm">トップページ</span>
          </NavLink>

          {/* 学習ガイド */}
          <div className="mt-5">
            <h2 className="text-sm text-gray-500 px-2 mb-2">学習ガイド</h2>

            <ul className="space-y-1">
              {learningLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end
                    onClick={onClose}
                    className={linkClassName}
                  >
                    <link.icon
                      size={18}
                      strokeWidth={1.5}
                      className="shrink-0"
                    />

                    <div>
                      {link.step && (
                        <span className="block text-[10px] text-gray-500">
                          {link.step}
                        </span>
                      )}

                      <span className="text-sm">{link.title}</span>

                      {link.note && (
                        <span className="block sm:inline sm:ml-2 text-[10px] text-gray-500">
                          {link.note}
                        </span>
                      )}
                    </div>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* アカウント */}
          <div className="mt-5 pt-5 border-t border-gray-200">
            <h2 className="text-sm text-gray-500 px-2 mb-2">アカウント</h2>

            <ul className="space-y-1">
              {accountLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end
                    onClick={onClose}
                    className={linkClassName}
                  >
                    <link.icon
                      size={18}
                      strokeWidth={1.5}
                      className="shrink-0"
                    />

                    <span className="text-sm">{link.title}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* 退会手続き */}
          <div className="mt-5 pt-5 border-t border-gray-200">
            <NavLink
              to="/mypage/withdrawal"
              onClick={onClose}
              className={linkClassName}
            >
              <UserRoundX size={18} strokeWidth={1.5} className="shrink-0" />

              <span className="text-sm">退会手続き</span>
            </NavLink>
          </div>
        </nav>
      </aside>
    </>
  );
}
