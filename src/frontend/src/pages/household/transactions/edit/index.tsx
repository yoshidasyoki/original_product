import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import type {
  Transaction,
  TransactionForm as TransactionFormType,
} from "../../../../types/household";
import {
  getTransactionById,
  updateTransaction,
} from "../../../../api/household";

import TransactionForm from "../TransactionForm";

export default function TransactionEditPage() {
  const { id } = useParams();
  const transactionId = Number(id);
  return <TransactionEditor key={transactionId} id={transactionId} />;
}

function TransactionEditor({ id }: { id: number }) {
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    async function fetchTransaction() {
      try {
        const data = await getTransactionById(id);
        setTransaction(data);
      } catch (error) {
        console.error(error);
        setLoadError("収支データの取得に失敗しました。");
      }
    }

    fetchTransaction();
  }, [id]);

  async function handleSubmit(form: TransactionFormType) {
    await updateTransaction(id, form);
    navigate("/learning/step2", { replace: true });
  }

  if (loadError) {
    return <p className="py-20 text-center text-red-500">{loadError}</p>;
  }

  if (!transaction) {
    return <p className="py-20 text-center">読み込み中...</p>;
  }

  return (
    <main className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold text-center mb-8">収支データの編集</h1>

      <TransactionForm
        initialValues={{
          type: transaction.type,
          categoryId: transaction.category.id,
          date: transaction.date,
          amount: transaction.amount,
          memo: transaction.memo ?? "",
        }}
        onSubmit={handleSubmit}
        submitLabel="変更内容を保存する"
      />
    </main>
  );
}
