import { useState, useEffect } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

import Button from "../../../components/Button";
import TransactionTypeTabs from "./TransactionTypeTabs";
import CategorySelector from "./CategorySelector";

import { ApiError } from "../../../api/ApiError";
import { getCategories } from "../../../api/household";
import type {
  TransactionForm as TransactionFormType,
  Category,
  TransactionType,
} from "../../../types/household";
import { useFlashMessage } from "../../../contexts/FlashMessageContext";
import Input from "../../../components/Input";

type TransactionFormProps = {
  initialValues: TransactionFormType;
  onSubmit: (form: TransactionFormType) => Promise<void>;
  submitLabel?: string;
};

// 表示するときだけカンマを付ける
function formatAmount(amount: number) {
  if (amount === 0) return "";
  return amount.toLocaleString("ja-JP");
}

// 途中の桁を編集したときに、カーソルが末尾に飛ばないようにする
function updateAmountInput(input: HTMLInputElement, amount: number) {
  const cursor = input.selectionStart ?? input.value.length;
  const textAfterCursor = input.value.slice(cursor);
  let digitsAfterCursor = textAfterCursor.replaceAll(",", "").length;

  input.value = formatAmount(amount);

  // カンマを数えず、右から同じ桁数だけ戻る
  let position = input.value.length;
  while (digitsAfterCursor > 0 && position > 0) {
    position--;
    if (input.value[position] !== ",") {
      digitsAfterCursor--;
    }
  }

  // カンマを削除したときは、その左側にカーソルを置く
  if (input.value[position - 1] === ",") {
    position--;
  }
  input.setSelectionRange(position, position);
}

export default function TransactionForm({
  initialValues,
  onSubmit,
  submitLabel = "登録する",
}: TransactionFormProps) {
  const { showFlashMessage } = useFlashMessage();

  // フォーム情報
  const [type, setType] = useState(initialValues.type);
  const [date, setDate] = useState(initialValues.date);
  const [memo, setMemo] = useState(initialValues.memo);
  const [amount, setAmount] = useState(initialValues.amount);
  const [categoryId, setCategoryId] = useState(initialValues.categoryId);

  // カテゴリ一覧
  const [categories, setCategories] = useState<Category[]>([]);

  // 読み込み・保存状態
  const [isCategoryLoading, setIsCategoryLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // エラー情報
  const [error, setError] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  // 種別に応じてカテゴリ一覧を取得
  useEffect(() => {
    async function fetchCategories() {
      setIsCategoryLoading(true);
      setCategoryError("");

      try {
        const data = await getCategories(type);
        setCategories(data);
      } catch (error) {
        console.error(error);
        setCategoryError("カテゴリの取得に失敗しました。");
      } finally {
        setIsCategoryLoading(false);
      }
    }

    fetchCategories();
  }, [type]);

  // 収入・支出の切り替え
  function handleTypeChange(nextType: TransactionType) {
    if (type === nextType || isSaving) return;

    setType(nextType);
    setCategoryId(null);
    setCategories([]);
    setIsCategoryLoading(true);

    setError("");
    setCategoryError("");
    setErrors({});
  }

  function handleAmountChange(e: ChangeEvent<HTMLInputElement>) {
    const input = e.currentTarget;

    const text = input.value.replaceAll(",", "");

    // 空欄は初期値の0に戻す
    const nextAmount = text === "" ? 0 : Number(text);
    if (!Number.isSafeInteger(nextAmount)) return;

    updateAmountInput(input, nextAmount);
    setAmount(nextAmount);
    clearFieldError("amount");
  }

  // 選択中のカテゴリが有効か確認
  const isValidCategory = categories.some(
    (category) => category.id === categoryId,
  );

  // 保存可能か判定
  const canSubmit =
    date !== "" &&
    Number.isInteger(amount) &&
    amount > 0 &&
    isValidCategory &&
    !isCategoryLoading &&
    !categoryError &&
    !isSaving;

  // 保存処理
  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!canSubmit) return;

    setError("");
    setErrors({});
    setIsSaving(true);

    try {
      await onSubmit({
        date: date,
        type,
        memo,
        amount,
        categoryId: categoryId,
      });
      showFlashMessage("success", "保存しました");
    } catch (error) {
      console.error(error);
      if (error instanceof ApiError && error.response?.status === 422) {
        setErrors(error.response.errors ?? {});
      }
      setError("収支データの保存に失敗しました。");
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } finally {
      setIsSaving(false);
    }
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
    <>
      {/* 収入・支出切り替え */}
      <TransactionTypeTabs type={type} onChange={handleTypeChange} />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-2xl mx-auto mt-10"
      >
        {error && (
          <p className="text-red-500 text-sm text-center mb-6">{error}</p>
        )}

        <fieldset disabled={isSaving} className="space-y-5 min-w-0">
          {/* 日付 */}
          <div className="grid grid-cols-[70px_1fr] items-start gap-3">
            <label htmlFor="date" className="text-sm pt-2">
              日付
            </label>

            <div>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  clearFieldError("date");
                }}
                error={errors.date?.[0]}
                className="w-full sm:w-60"
                required
              />
            </div>
          </div>

          {/* メモ */}
          <div className="grid grid-cols-[70px_1fr] items-start gap-3">
            <label htmlFor="memo" className="text-sm pt-2">
              メモ
            </label>

            <div>
              <Input
                id="memo"
                type="text"
                value={memo}
                onChange={(e) => {
                  setMemo(e.target.value);
                  clearFieldError("memo");
                }}
                error={errors.memo?.[0]}
                className="w-full"
                placeholder="メモを入力"
              />
            </div>
          </div>

          {/* 金額 */}
          <div className="grid grid-cols-[70px_1fr] items-start gap-3">
            <label htmlFor="amount" className="text-sm pt-2">
              {type === "expense" ? "支出" : "収入"}
            </label>

            <div className="flex items-start gap-3">
              <div className="w-full min-w-0 sm:w-60">
                <Input
                  id="amount"
                  type="text"
                  inputMode="numeric"
                  value={formatAmount(amount)}
                  onChange={handleAmountChange}
                  error={errors.amount?.[0]}
                  placeholder="0"
                  required
                />
              </div>

              <span className="text-sm shrink-0 pt-2">円</span>
            </div>
          </div>

          {/* カテゴリ選択 */}
          <section className="pt-5">
            <h2 className="text-sm font-medium mb-4">カテゴリー</h2>

            {categoryError ? (
              <p className="text-red-500 text-sm text-center py-8">
                {categoryError}
              </p>
            ) : (
              <CategorySelector
                categories={categories}
                selectedId={categoryId}
                onChange={setCategoryId}
                isLoading={isCategoryLoading}
              />
            )}

            {errors.categoryId?.[0] && (
              <p className="text-red-500 text-xs mt-2">
                {errors.categoryId[0]}
              </p>
            )}
          </section>
        </fieldset>

        {/* ボタン */}
        <div className="grid grid-cols-2 gap-4 sm:gap-8 max-w-md mx-auto mt-12">
          <Button
            to="/learning/step2"
            borderColor="border-gray-300"
            bgColor="bg-gray-200"
            textColor="text-gray-700"
            hoverBorderColor="hover:border-gray-400"
            hoverBgColor="hover:bg-gray-300"
            className="py-2.5 text-sm"
          >
            一覧に戻る
          </Button>

          <Button
            type="submit"
            disabled={!canSubmit}
            className={`
              py-2.5 text-sm
              ${!canSubmit ? "opacity-50" : ""}
            `}
          >
            {isSaving ? "保存中..." : submitLabel}
          </Button>
        </div>
      </form>
    </>
  );
}
