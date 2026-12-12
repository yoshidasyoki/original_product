import { useNavigate } from "react-router-dom";

import TransactionForm from "../TransactionForm";
import type { TransactionForm as TransactionFormType } from "../../../../types/household";
import { createTransaction } from "../../../../api/household";

// 現在の日付を取得
function getToday() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function TransactionCreatePage() {
  const navigate = useNavigate();

  // フォームの初期値
  const initialValues: TransactionFormType = {
    type: "expense",
    date: getToday(),
    memo: "",
    amount: 0,
    categoryId: null,
  };

  // 新規登録処理
  async function handleSubmit(form: TransactionFormType) {
    await createTransaction(form);

    navigate("/learning/step2", {
      replace: true,
    });
  }

  return (
    <main className="w-full max-w-xl mx-auto px-4 sm:px-8 py-10">
      <h1 className="text-2xl font-bold text-center mb-8">家計簿登録</h1>

      <TransactionForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        submitLabel="登録する"
      />
    </main>
  );
}
