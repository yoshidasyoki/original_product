import { useState, useEffect } from "react";

import { useAuth } from "../../../contexts/AuthContext";
import { getLearningProgress } from "../../../api/learningProgress";
import type { LearningStatus } from "../../../types/learningProgress";
import CurriculumCard from "./CurriculumCard";

const curriculums = [
  {
    id: 1,
    step: "01",
    title: "積立投資とNISAについての基礎を知ろう",
    description: [
      "そもそも投資やNISAとは何なのか？というところから学習を行います。",
      "また資産形成についての理解も深め、投資ライフへのイメージをつけていただきます。",
    ],
    to: "/learning/step1",
    requiresAuth: false,
  },
  {
    id: 2,
    step: "02",
    title: "投資可能額を把握しよう",
    description: [
      "家計簿機能を使って月々の支出を簡単に把握します。",
      "現在の生活でいくら投資に回せるかを把握してNISAを始める上での準備を行っていきます。",
    ],
    to: "/learning/step2",
    requiresAuth: true,
  },
  {
    id: 3,
    step: "03",
    title: "シミュレーションで将来の資産を予測しよう",
    description: [
      "ステップ2で把握した投資可能額をもとに将来の資産額をシミュレーションします。",
      "また暴落などを想定したリスクシミュレーションも行い、投資リスクを正しく理解できる状態を目指します。",
    ],
    to: "/learning/step3",
    requiresAuth: false,
  },
  {
    id: 4,
    step: "04",
    title: "投資を始める準備をしよう",
    description: [
      "このステップでは実際にNISAを始めるステップを紹介します。",
      "NISA口座の開設や商品選択について簡単に紹介します。ここまで達成できればあなたもNISAデビュー！",
    ],
    to: "/learning/step4",
    requiresAuth: false,
  },
];

export default function LearningListPage() {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [learningProgress, setLearningProgress] = useState<
    Record<number, LearningStatus>
  >({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // 学習進捗を取得
  useEffect(() => {
    // 認証状態の確認中は処理しない
    if (isAuthLoading) return;

    setLearningProgress({});
    setError("");

    // 未ログイン時はAPIを実行しない
    if (!isAuthenticated) {
      setIsLoading(false);
      return;
    }

    async function fetchLearningProgress() {
      setIsLoading(true);

      try {
        const response = await getLearningProgress();
        const progress = Object.fromEntries(
          response.map((curriculum) => [curriculum.id, curriculum.status]),
        );

        setLearningProgress(progress);
      } catch (error) {
        console.error(error);
        setError("学習進捗の取得に失敗しました。");
      } finally {
        setIsLoading(false);
      }
    }

    fetchLearningProgress();
  }, [isAuthenticated, isAuthLoading]);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-8 pt-10 pb-20">
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-10">
        学習カリキュラム
      </h1>

      {error && (
        <p className="mb-6 text-sm text-red-600 text-center">{error}</p>
      )}

      <div className="flex flex-col gap-6 md:gap-10">
        {curriculums.map((curriculum) => (
          <CurriculumCard
            key={curriculum.id}
            curriculum={curriculum}
            status={learningProgress[curriculum.id]}
            isAuthenticated={isAuthenticated}
            isLoading={isAuthLoading || isLoading}
          />
        ))}
      </div>
    </main>
  );
}
