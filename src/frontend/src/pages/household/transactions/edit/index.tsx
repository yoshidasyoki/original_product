import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { ApiError } from "../../../../api/ApiError";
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

        if (error instanceof ApiError) {
          const status = error.response.status;

          if (status === 403 || status === 404) {
            navigate(`/errors/${status}page`, {
              replace: true,
              state: {
                buttonLabel: "家計簿へ戻る",
                buttonTo: "/learning/step2",
              },
            });
            return;
          }
        }

        setLoadError("収支データの取得に失敗しました。");
      }
    }

    fetchTransaction();
  }, [id, navigate]);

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
    <main className="w-full max-w-xl mx-auto px-6 py-12">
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
