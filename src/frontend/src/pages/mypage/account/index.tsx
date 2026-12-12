import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CircleAlert } from "lucide-react";
import type { SubmitEvent } from "react";

import { useAuth } from "../../../contexts/AuthContext";
import { useFlashMessage } from "../../../contexts/FlashMessageContext";
import { updateAccountInfo } from "../../../api/account";
import type { User } from "../../../types/user";
import { ApiError } from "../../../api/ApiError";
import Button from "../../../components/Button";

export default function AccountEditPage() {
  const { user } = useAuth();

  return <AccountEditForm user={user} />;
}

function AccountEditForm({ user }: { user: User | null }) {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const { showFlashMessage } = useFlashMessage();

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isLoading) return;

    // フロント側のバリデーションチェック
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setError("処理に失敗しました");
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
    setIsLoading(true);

    try {
      await updateAccountInfo(name, email, password);
      await refreshUser();
      navigate("/mypage");
      showFlashMessage("success", "更新が完了しました");
    } catch (error) {
      console.error(error);
      if (error instanceof ApiError && error.response?.status === 422) {
        setErrors(error.response.errors ?? {});
      }

      setError("処理に失敗しました");

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    } finally {
      setPassword("");
      setIsLoading(false);
    }
  }

  // フロント側でのバリデーションチェック項目を定義
  function validate() {
    const validationErrors: Record<string, string[]> = {};

    if (!name.trim()) {
      validationErrors.name = ["ユーザ名は必須です。"];
    } else if (name.length > 50) {
      validationErrors.name = ["ユーザ名は50文字以内で入力してください。"];
    }

    if (!email.trim()) {
      validationErrors.email = ["メールアドレスをは必須です。"];
    }

    if (!password.trim()) {
      validationErrors.password = ["パスワードは必須です。"];
    }

    return validationErrors;
  }

  // 入力欄のCSSデザインを定義
  const inputClassName = `
    w-full border border-gray-300 rounded-md
    px-3 py-2 outline-none
    focus:ring-1 focus:ring-gray-300
  `;

  return (
    <main className="px-4 pt-12 pb-16 md:pt-16">
      {/* ページタイトル */}
      <div className="text-center mb-8">
        <h1 className="text-xl md:text-2xl font-medium">
          アカウント情報の編集
        </h1>

        <p className="mt-5 text-sm text-gray-500">
          登録しているアカウント情報を変更できます。
        </p>
      </div>

      {/* 編集フォーム */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="
          w-full max-w-lg mx-auto
          rounded-2xl border border-gray-300
          px-6 py-8 md:px-10 md:py-9
        "
      >
        {error && (
          <div
            className="
              flex items-center justify-center gap-2
              mb-4 text-center text-red-600 text-sm
              bg-red-50 py-3 rounded-lg
            "
          >
            <CircleAlert size={20} className="shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="space-y-5">
          {/* ユーザー名 */}
          <div>
            <label htmlFor="name" className="block mb-2 text-sm font-medium">
              ユーザー名
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className={inputClassName}
              required
            />

            {errors.name && (
              <p className="text-red-600 text-xs mt-1">{errors.name[0]}</p>
            )}
          </div>

          {/* メールアドレス */}
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium">
              メールアドレス
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className={inputClassName}
              required
            />

            {errors.email && (
              <p className="text-red-600 text-xs mt-1">{errors.email[0]}</p>
            )}
          </div>

          {/* 現在のパスワード */}
          <div>
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium"
            >
              現在のパスワード
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className={inputClassName}
              required
            />

            {errors.password && (
              <p className="text-red-600 text-xs mt-1">{errors.password[0]}</p>
            )}

            <p className="mt-2 text-xs text-gray-500">
              本人確認のため、現在のパスワードを入力してください。
            </p>
          </div>
        </div>

        {/* 操作ボタン */}
        <div className="grid grid-cols-2 gap-3 mt-10 md:mt-12">
          <Button
            type="button"
            onClick={() => navigate("/mypage")}
            borderColor="border-gray-300"
            bgColor="bg-white"
            hoverBorderColor="hover:border-gray-300"
            hoverBgColor="hover:bg-gray-100"
            textColor="text-gray-700"
            className="w-full text-sm px-2 py-3"
          >
            キャンセル
          </Button>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full text-sm px-2 py-3"
          >
            {isLoading ? "保存中..." : "保存する"}
          </Button>
        </div>
      </form>
    </main>
  );
}
