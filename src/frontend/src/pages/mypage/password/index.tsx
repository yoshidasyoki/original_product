import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CircleAlert } from "lucide-react";
import type { SubmitEvent } from "react";

import { useFlashMessage } from "../../../contexts/FlashMessageContext";
import { updatePassword } from "../../../api/account";
import { ApiError } from "../../../api/ApiError";
import Button from "../../../components/Button";
import Input from "../../../components/Input";

export default function PasswordEditPage() {
  const navigate = useNavigate();
  const { showFlashMessage } = useFlashMessage();

  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [isSaving, setIsSaving] = useState(false);

  console.log(errors);
  // パスワード変更処理
  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isSaving) return;

    // フロント側のバリデーションチェック
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setError("入力内容をご確認ください。");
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
    setIsSaving(true);

    try {
      await updatePassword(currentPassword, password, passwordConfirmation);
      navigate("/mypage");
      showFlashMessage("success", "更新が完了しました");
    } catch (error) {
      console.error(error);

      if (error instanceof ApiError && error.response?.status === 422) {
        setErrors(error.response.errors ?? {});
        setError("入力内容をご確認ください。");
      } else {
        setError("パスワードの変更に失敗しました。");
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    } finally {
      setIsSaving(false);
    }
  }

  // フロント側でのバリデーションチェック項目を定義
  function validate() {
    const validationErrors: Record<string, string[]> = {};

    if (!currentPassword.trim()) {
      validationErrors.currentPassword = ["現在のパスワードは必須です。"];
    }

    if (password.length < 8) {
      validationErrors.password = ["パスワードは8文字以上で入力してください。"];
    } else if (password.length > 50) {
      validationErrors.password = [
        "パスワードは50文字以内で入力してください。",
      ];
    } else if (password !== passwordConfirmation) {
      validationErrors.passwordConfirmation = [
        "パスワードと確認用パスワードの入力が一致しません。",
      ];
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
    <main className="px-4 pt-12 pb-16 md:pt-16">
      {/* ページタイトル */}
      <div className="text-center mb-8">
        <h1 className="text-xl md:text-2xl font-medium">パスワード変更</h1>

        <p className="mt-5 text-sm text-gray-500">
          新しいパスワードを設定することができます。
        </p>
      </div>

      {/* パスワード変更フォーム */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="
          w-full max-w-lg mx-auto
          rounded-2xl border border-gray-300
          px-6 py-8 md:px-10 md:py-9
        "
      >
        {/* エラーメッセージ */}
        {error && (
          <div
            role="alert"
            className="
              flex items-center justify-center gap-2
              mb-4 text-center text-red-600 text-sm
              bg-red-50 py-2 rounded-lg
            "
          >
            <CircleAlert size={20} className="shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="space-y-5">
          {/* 現在のパスワード */}
          <div>
            <label
              htmlFor="currentPassword"
              className="block mb-2 text-sm font-medium"
            >
              現在のパスワード
            </label>

            <Input
              id="currentPassword"
              type="password"
              value={currentPassword}
              onChange={(e) => {
                setCurrentPassword(e.target.value);
                clearFieldError("currentPassword");
              }}
              error={errors.currentPassword?.[0]}
              autoComplete="current-password"
              required
            />
          </div>

          {/* 新しいパスワード */}
          <div>
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium"
            >
              新しいパスワード
            </label>
            <p className="text-xs text-gray-500 mb-1">
              ※ 8文字以上で設定してください
            </p>

            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearFieldError("password");
              }}
              error={errors.password?.[0]}
              autoComplete="new-password"
              required
            />
          </div>

          {/* 新しいパスワード（確認） */}
          <div>
            <label
              htmlFor="passwordConfirmation"
              className="block mb-2 text-sm font-medium"
            >
              新しいパスワード（確認）
            </label>

            <Input
              id="passwordConfirmation"
              type="password"
              value={passwordConfirmation}
              onChange={(e) => {
                setPasswordConfirmation(e.target.value);
                clearFieldError("passwordConfirmation");
              }}
              error={errors.passwordConfirmation?.[0]}
              autoComplete="new-password"
              required
            />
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
            disabled={isSaving}
          >
            キャンセル
          </Button>

          <Button
            type="submit"
            className="w-full text-sm px-2 py-3"
            disabled={isSaving}
          >
            {isSaving ? "保存中..." : "保存する"}
          </Button>
        </div>
      </form>
    </main>
  );
}
