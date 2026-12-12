import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, TriangleAlert, CircleAlert } from "lucide-react";
import type { SubmitEvent } from "react";

import { ApiError } from "../../../api/ApiError";
import { deleteAccount } from "../../../api/account";
import { useAuth } from "../../../contexts/AuthContext";
import Button from "../../../components/Button";
import Input from "../../../components/Input";

const deletionItems = [
  "アカウント情報",
  "学習ガイドの進捗状況",
  "家計簿の収入・支出データ",
];

export default function AccountDeletePage() {
  const navigate = useNavigate();
  const { clearAuth } = useAuth();

  const [password, setPassword] = useState("");
  const [isAgreed, setIsAgreed] = useState(false);

  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [isLoading, setIsLoading] = useState(false);

  // 退会処理を実行できるか判定
  const canSubmit = isAgreed && password !== "" && !isLoading;

  // 退会処理
  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!canSubmit) return;

    setError("");
    setErrors({});
    setIsLoading(true);

    try {
      await deleteAccount(password);
      clearAuth();
      navigate("/");
    } catch (error) {
      console.error(error);

      if (error instanceof ApiError && error.response?.status === 422) {
        setErrors(error.response.errors ?? {});
        setError("入力内容をご確認ください。");
      } else {
        setError("退会処理に失敗しました。");
      }
    } finally {
      setPassword("");
      setIsLoading(false);
    }
  }

  function clearFieldError(name: string) {
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  }

  return (
    <main className="px-4 pt-12 pb-16 md:pt-16">
      {/* ページタイトル */}
      <div className="text-center mb-10">
        <h1 className="text-xl md:text-2xl font-medium">退会手続き</h1>

        {error && (
          <div
            role="alert"
            className="
              flex items-center justify-center gap-2
              mt-6 text-center text-red-600 text-sm
            "
          >
            <CircleAlert size={20} className="shrink-0" />
            <p>{error}</p>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-lg mx-auto"
      >
        {/* 削除対象の説明 */}
        <section className="mb-6">
          <p className="text-sm">退会すると、以下のデータが削除されます。</p>

          <ul className="mt-4 space-y-3 pl-3">
            {deletionItems.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <Check size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 注意事項 */}
        <div
          className="
            flex items-start gap-2
            rounded-lg border border-red-200 bg-red-50
            px-4 py-3 mb-6 text-sm text-red-600
          "
        >
          <TriangleAlert size={18} className="shrink-0 mt-0.5" />

          <p className="leading-relaxed">
            退会後、削除されたデータを復元することはできません。
          </p>
        </div>

        {/* 現在のパスワード */}
        <div className="mb-6">
          <label htmlFor="password" className="block mb-2 text-sm font-medium">
            現在のパスワード
          </label>

          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              clearFieldError("password");
            }}
            error={errors.password?.[0]}
            placeholder="パスワードを入力する"
            disabled={isLoading}
            required
          />

          <p className="mt-2 text-xs text-gray-500">
            本人確認のため、現在のパスワードを入力してください。
          </p>
        </div>

        {/* 注意事項への同意 */}
        <div className="mb-6">
          <label
            htmlFor="agreement"
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              id="agreement"
              type="checkbox"
              checked={isAgreed}
              onChange={(e) => setIsAgreed(e.target.checked)}
              className="w-4 h-4 accent-gray-600 cursor-pointer"
              disabled={isLoading}
              required
            />

            <span className="text-sm">
              注意事項を確認し、退会に同意します。
            </span>
          </label>
        </div>

        {/* 操作ボタン */}
        <div className="grid grid-cols-2 gap-3 mt-8">
          <Button
            type="button"
            onClick={() => navigate("/mypage")}
            borderColor="border-gray-300"
            bgColor="bg-white"
            hoverBorderColor="hover:border-gray-300"
            hoverBgColor="hover:bg-gray-100"
            textColor="text-gray-700"
            className="w-full text-sm px-2 py-3"
            disabled={isLoading}
          >
            キャンセル
          </Button>

          <Button
            type="submit"
            borderColor="border-red-400"
            bgColor="bg-red-50"
            hoverBorderColor="hover:border-red-500"
            hoverBgColor="hover:bg-red-100"
            textColor="text-red-600"
            className="
              w-full text-sm px-2 py-3
              disabled:opacity-40 disabled:cursor-not-allowed
            "
            disabled={!canSubmit}
          >
            {isLoading ? "処理中..." : "退会する"}
          </Button>
        </div>
      </form>
    </main>
  );
}
