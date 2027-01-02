import { useState } from "react";
import type { SubmitEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";
import { useFlashMessage } from "../../contexts/FlashMessageContext";
import { ApiError } from "../../api/ApiError";
import Button from "../../components/Button";
import Input from "../../components/Input";

export default function LoginPage() {
  const { login, guestLogin } = useAuth();
  const { showFlashMessage } = useFlashMessage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  const [loadingType, setLoadingType] = useState<"login" | "guest" | null>(
    null,
  );
  const isLoading = loadingType !== null;

  async function handleLogin(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isLoading) return;

    // フロント側のバリデーションチェック
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setError("入力内容を確認してください。");
      setErrors(validationErrors);

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
      return;
    }

    setError("");
    setErrors({});
    setLoadingType("login");

    try {
      await login(email, password);
      showFlashMessage("success", "ログインしました");
    } catch (error) {
      console.error(error);
      if (error instanceof ApiError) {
        const status = error.response.status;

        if (status === 422) {
          setErrors(error.response.errors ?? {});
          setError("入力内容を確認してください。");
        } else if (status === 401) {
          setError("入力情報が正しくありません。");
        } else if (status === 429) {
          setError("ログイン試行回数の上限に達しました。");
        } else {
          setError("ログインに失敗しました。");
        }
      } else {
        setError("ログインに失敗しました。");
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    } finally {
      setLoadingType(null);
    }
  }

  // ゲストログイン
  async function handleGuestLogin(): Promise<void> {
    if (isLoading) return;

    setError("");
    setErrors({});
    setLoadingType("guest");

    try {
      await guestLogin();
      showFlashMessage("success", "ゲストログインしました");
    } catch (error) {
      console.error(error);
      setError("ゲストログインに失敗しました。");

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    } finally {
      setLoadingType(null);
    }
  }

  // フロント側でのバリデーションチェック項目を定義
  function validate() {
    const validationErrors: Record<string, string[]> = {};

    if (!email.trim()) {
      validationErrors.email = ["メールアドレスは必須です。"];
    }

    if (!password.trim()) {
      validationErrors.password = ["パスワードは必須です。"];
    }

    return validationErrors;
  }

  // 指定した入力項目のエラーを解除
  function clearFieldError(name: string) {
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-theme-50 px-6 py-12">
      <div className="w-full max-w-md">
        {/* ログインカード */}
        <div className="bg-white border border-gray-300 rounded-2xl px-6 sm:px-14 py-10">
          {/* タイトル */}
          <div className="text-center mb-8">
            <h1 className="text-3xl text-theme-700 font-medium">Sign In</h1>
            <p className="text-sm text-gray-400 mt-3">アカウントにログイン</p>
          </div>

          {error && (
            <div
              className="
              bg-red-50 border border-red-600 rounded-sm py-2 mb-4 text-center
              text-red-600 text-sm"
            >
              <p>{error}</p>
            </div>
          )}

          {/* ログインフォーム */}
          <form onSubmit={handleLogin} noValidate className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm mb-2">
                メールアドレス
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError("email");
                }}
                error={errors.email?.[0]}
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm mb-2">
                パスワード
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearFieldError("password");
                }}
                error={errors.password?.[0]}
                required
              />
            </div>

            {/* ログインボタン */}
            <div className="pt-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full py-2"
              >
                {loadingType === "login" ? "ログイン中..." : "ログイン"}
              </Button>
            </div>

            {/* 区切り線 */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 border-t border-gray-200" />
              <span className="text-xs text-gray-400">または</span>
              <div className="flex-1 border-t border-gray-200" />
            </div>

            {/* ゲストログイン */}
            <div className="mt-5 text-center">
              <Button
                type="button"
                onClick={handleGuestLogin}
                disabled={isLoading}
                borderColor="border-theme-300"
                bgColor="bg-white"
                textColor="text-theme-700"
                hoverBgColor="hover:bg-white"
                className="w-full py-2"
              >
                {loadingType === "guest" ? "ログイン中..." : "ゲストログイン"}
              </Button>

              <p className="text-xs text-gray-400 mt-3">
                アカウント登録不要でお試しいただけます。
              </p>
              <p className="text-xs text-gray-400 mt-1">
                ※ 登録データはログアウト時に削除されます。
              </p>
            </div>
          </form>

          {/* 新規登録へのリンク */}
          <div className="border-t border-gray-200 mt-6 pt-4 text-center">
            <p className="text-xs text-gray-400 mb-1">
              アカウントをお持ちでない方
            </p>
            <Link
              to="/users/create"
              className="text-sm text-theme-400 underline hover:text-theme-700"
            >
              新規登録はこちら
            </Link>
          </div>
        </div>

        {/* トップページへのリンク */}
        <div className="flex justify-center mt-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 "
          >
            <ArrowLeft size={16} />
            トップページへ戻る
          </Link>
        </div>
      </div>
    </main>
  );
}
