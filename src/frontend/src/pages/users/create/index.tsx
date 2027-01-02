import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { SubmitEvent } from "react";
import { ApiError } from "../../../api/ApiError";

import { useFlashMessage } from "../../../contexts/FlashMessageContext";
import register from "../../../api/users";
import Button from "../../../components/Button";
import Input from "../../../components/Input";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { showFlashMessage } = useFlashMessage();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  const [error, setError] = useState(""); // 全体のエラーを格納
  const [errors, setErrors] = useState<Record<string, string[]>>({}); // email, passwordなど個別のエラーを格納

  const [isSaving, setIsSaving] = useState(false);

  // アカウント作成の処理
  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSaving) return;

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
    setIsSaving(true);
    try {
      await register(name, email, password, passwordConfirmation);
      navigate("/login");
      showFlashMessage("success", "登録が完了しました");
    } catch (error) {
      console.error(error);
      if (error instanceof ApiError) {
        const status = error.response.status;

        if (status === 422) {
          setErrors(error.response.errors ?? {});
          setError("入力内容を確認してください。");
        } else if (status === 429) {
          setError("登録試行回数の上限に達しました。");
        } else {
          setError("処理に失敗しました。");
        }
      } else {
        setError("処理に失敗しました。");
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

    if (!name.trim()) {
      validationErrors.name = ["ユーザ名を入力してください。"];
    } else if (name.length > 50) {
      validationErrors.name = ["ユーザ名は50文字以内で入力してください。"];
    }

    if (!email.trim()) {
      validationErrors.email = ["メールアドレスを入力してください。"];
    }

    if (password.length < 8) {
      validationErrors.password = ["パスワードは8文字以上で入力してください。"];
    } else if (password.length > 50) {
      validationErrors.password = [
        "パスワードは50文字以内で入力してください。",
      ];
    } else if (password !== passwordConfirmation) {
      validationErrors.passwordConfirmation = [
        "パスワードと確認用の入力が一致しません。",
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

          {error && (
            <div
              className="
              bg-red-50 border border-red-600 rounded-sm py-2 mb-4 text-center
              text-red-600 text-sm"
            >
              <p>{error}</p>
            </div>
          )}

          {/* 新規登録フォーム */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* ユーザ名 */}
            <div>
              <label htmlFor="name" className={labelClassName}>
                ユーザ名
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearFieldError("name");
                }}
                error={errors.name?.[0]}
                required
              />
            </div>

            {/* メールアドレス */}
            <div>
              <label htmlFor="email" className={labelClassName}>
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

            {/* パスワード */}
            <div>
              <label htmlFor="password" className={labelClassName}>
                パスワード
              </label>
              <p className="text-xs text-gray-500 mb-1">
                ※ 8文字以上で設定してください
              </p>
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

            {/* パスワード確認 */}
            <div>
              <label htmlFor="password_confirmation" className={labelClassName}>
                パスワード（確認）
              </label>
              <Input
                id="password_confirmation"
                name="password_confirmation"
                type="password"
                value={passwordConfirmation}
                onChange={(e) => {
                  setPasswordConfirmation(e.target.value);
                  clearFieldError("passwordConfirmation");
                }}
                error={errors.passwordConfirmation?.[0]}
                required
              />
            </div>

            {/* 新規登録ボタン */}
            <div className="pt-3">
              <Button type="submit" className="w-full py-2" disabled={isSaving}>
                {isSaving ? "登録中..." : "新規登録"}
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
