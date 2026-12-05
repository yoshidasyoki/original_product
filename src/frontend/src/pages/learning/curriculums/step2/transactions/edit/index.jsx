import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getTransactionById,
  updateTransaction,
} from "../../../../../../api/household";

import TransactionForm from "../TransactionForm";

export default function TransactionEditPage() {
  const { id } = useParams();

  return <TransactionEditor key={id} id={id} />;
}

function TransactionEditor({ id }) {
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchTransaction() {
      try {
        const data = await getTransactionById(id);

        if (!ignore) {
          setTransaction(data);
        }
      } catch {
        if (!ignore) {
          setLoadError("収支データの取得に失敗しました。");
        }
      }
    }

    fetchTransaction();

    return () => {
      ignore = true;
    };
  }, [id]);

  async function handleSubmit(form) {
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
