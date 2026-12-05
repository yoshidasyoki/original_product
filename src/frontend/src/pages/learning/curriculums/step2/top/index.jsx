import { useState, useEffect } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

import Button from "../../../../../components/Button";
import { useAuth } from "../../../../../contexts/AuthContext";

import MonthSelector from "./MonthSelector";
import MonthlySummarySection from "./MonthlySummarySection";
import CategorySummarySection from "./CategorySummarySection";
import TransactionListSection from "./TransactionSection";

import {
  getTransactions,
  getCategorySummaries,
  deleteTransaction,
} from "../../../../../api/household";

export default function Step2Page() {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const now = new Date();

  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth() + 1);

  const [summary, setSummary] = useState({
    income: 0,
    expense: 0,
    balance: 0,
  });

  const [transactions, setTransactions] = useState([]);
  const [categorySummaries, setCategorySummaries] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  // APIに送信する年月を生成
  const targetMonth = `${year}-${String(month).padStart(2, "0")}`;

  // 指定した年月の家計簿データを取得
  useEffect(() => {
    if (isAuthLoading || !isAuthenticated) return;

    let ignore = false;

    async function fetchHouseholdData() {
      setIsLoading(true);
      setError("");

      try {
        const [transactionData, summaryData] = await Promise.all([
          getTransactions(targetMonth),
          getCategorySummaries(targetMonth),
        ]);

        if (ignore) return;

        setSummary(transactionData.summary);
        setTransactions(transactionData.transactions);
        setCategorySummaries(summaryData);
      } catch {
        if (!ignore) {
          setError("家計簿データの取得に失敗しました。");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchHouseholdData();

    return () => {
      ignore = true;
    };
  }, [isAuthLoading, isAuthenticated, targetMonth, reloadKey]);

  // 今月に戻すボタンの処理
  function handleResetMonth() {
    const now = new Date();

    setYear(now.getFullYear());
    setMonth(now.getMonth() + 1);
  }

  // 収支データの削除
  async function handleDelete(id) {
    if (!window.confirm("この収支データを削除しますか？")) {
      return;
    }

    try {
      await deleteTransaction(id);

      // 削除後にデータを再取得
      setReloadKey((prev) => prev + 1);
    } catch {
      setError("収支データの削除に失敗しました。");
    }
  }

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-8 py-12">
      {/* ページタイトル */}
      <section className="text-center mb-10">
        <div className="w-fit mx-auto text-left">
          <p className="text-theme-700 font-bold text-sm">STEP 02</p>

          <h1 className="text-2xl md:text-3xl font-bold mt-2">
            投資可能額を把握しよう
          </h1>
        </div>

        <p className="text-gray-600 mt-5">
          家計簿をつけて自分の投資可能額を把握しましょう
        </p>
      </section>

      {/* 年月選択 */}
      {isAuthenticated && (
        <MonthSelector
          year={year}
          month={month}
          onYearChange={setYear}
          onMonthChange={setMonth}
          onReset={handleResetMonth}
        />
      )}

      {isAuthenticated && error && (
        <p className="text-red-500 text-center my-6">{error}</p>
      )}

      {isAuthLoading || (isAuthenticated && isLoading) ? (
        <p className="text-center text-gray-500 py-20">読み込み中...</p>
      ) : !isAuthenticated ? (
        <div className="text-center space-y-4">
          <p className="text-gray-600">
            家計簿を利用するにはログインしてください。
          </p>
          <Button to="/login" className="px-5 py-2">
            ログイン
          </Button>
        </div>
      ) : (
        <div className="space-y-14">
          <MonthlySummarySection summary={summary} />

          <CategorySummarySection summaries={categorySummaries} />

          <TransactionListSection
            transactions={transactions}
            onDelete={handleDelete}
          />
        </div>
      )}

      {/* 学習ガイドのナビゲーション */}
      <section className="max-w-lg mx-auto mt-16 space-y-5">
        {/* STEP01と同様の学習完了ボタンを配置 */}

        <div className="grid grid-cols-2 gap-4">
          <Button
            to="/learning"
            borderColor="border-gray-300"
            bgColor="bg-gray-100"
            textColor="text-gray-700"
            hoverBgColor="hover:bg-gray-200"
            className="py-3 text-sm"
          >
            <ArrowLeft size={16} />
            一覧へ戻る
          </Button>

          <Button to="/learning/step3" className="py-3">
            次へ進む
            <ArrowRight size={18} />
          </Button>
        </div>
      </section>
    </main>
  );
}
