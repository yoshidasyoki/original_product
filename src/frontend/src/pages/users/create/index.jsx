import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Button from "../../../components/Button";

export default function RegisterPage() {
  const inputClassName = `
    w-full border border-gray-300 rounded-md
    px-3 py-2 outline-none
    focus:ring-1 focus:ring-gray-300
  `;

  const labelClassName = "block text-sm mb-2";

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-green-50 px-6 py-12">
      <div className="w-full max-w-md">
        {/* 新規登録カード */}
        <div className="bg-white border border-gray-200 rounded-2xl px-6 sm:px-14 py-10">
          {/* タイトル */}
          <div className="text-center mb-8">
            <h1 className="text-3xl text-theme-700 font-medium">Sign Up</h1>
            <p className="text-sm text-gray-400 mt-3">新しいアカウントを作成</p>
          </div>

          {/* 新規登録フォーム */}
          <form className="space-y-4">
            {/* ユーザ名 */}
            <div>
              <label htmlFor="name" className={labelClassName}>
                ユーザ名
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="username"
                required
                className={inputClassName}
              />
            </div>

            {/* メールアドレス */}
            <div>
              <label htmlFor="email" className={labelClassName}>
                メールアドレス
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className={inputClassName}
              />
            </div>

            {/* パスワード */}
            <div>
              <label htmlFor="password" className={labelClassName}>
                パスワード
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                className={inputClassName}
              />
            </div>

            {/* パスワード確認 */}
            <div>
              <label htmlFor="password_confirmation" className={labelClassName}>
                パスワード（確認）
              </label>
              <input
                id="password_confirmation"
                name="password_confirmation"
                type="password"
                autoComplete="new-password"
                required
                className={inputClassName}
              />
            </div>

            {/* 新規登録ボタン */}
            <div className="pt-3">
              <Button
                type="submit"
                className="w-full py-2"
              >
                新規登録
              </Button>
            </div>
          </form>

          {/* ログインページへのリンク */}
          <div className="border-t border-gray-200 mt-6 pt-4 text-center">
            <p className="text-xs text-gray-400 mb-1">
              すでにアカウントをお持ちの方
            </p>
            <Link
              to="/login"
              className="text-sm text-theme-400 underline hover:text-theme-700"
            >
              ログインはこちら
            </Link>
          </div>
        </div>

        {/* トップページへのリンク */}
        <div className="flex justify-center mt-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700"
          >
            <ArrowLeft size={16} />
            トップページへ戻る
          </Link>
        </div>
      </div>
    </main>
  );
}
