import { useState, useEffect } from "react";
import { SquareCheck, CircleCheck, ArrowRight } from "lucide-react";

import { useAuth } from "../../../../contexts/AuthContext";
import Button from "../../../../components/Button";
import LearningCompleteButton from "../../components/LearningCompleteButton";

import {
  getLearningProgressById,
  updateLearningProgressById,
} from "../../../../api/learningProgress";

const CURRICULUM_ID = 4;

const checkItems = [
  "自分に合った金融機関を理解できた",
  "投資商品の選び方を理解できた",
  "無理のない範囲で投資することを理解できた",
];

const curriculums = [
  {
    id: 1,
    title: "積立投資とNISAの基本",
  },
  {
    id: 2,
    title: "投資のリスクとリターン",
  },
  {
    id: 3,
    title: "積立投資のシミュレーション",
  },
  {
    id: 4,
    title: "NISA口座の開設と商品選び",
  },
];

export default function SummarySection() {
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [isCompleted, setIsCompleted] = useState(false);
  const [isProgressLoading, setIsProgressLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  // 学習進捗を取得
  useEffect(() => {
    if (isAuthLoading) return;

    if (!isAuthenticated) {
      setIsCompleted(false);
      setIsProgressLoading(false);
      setError("");
      return;
    }

    let ignore = false;

    async function fetchProgress() {
      setIsProgressLoading(true);
      setError("");

      try {
        const progress = await getLearningProgressById(CURRICULUM_ID);

        if (!ignore) {
          setIsCompleted(progress.status === "completed");
        }
      } catch (error) {
        if (!ignore) {
          setError("学習進捗の取得に失敗しました。");
        }
      } finally {
        if (!ignore) {
          setIsProgressLoading(false);
        }
      }
    }

    fetchProgress();

    return () => {
      ignore = true;
    };
  }, [isAuthenticated, isAuthLoading]);

  // 学習完了を記録
  async function handleComplete() {
    setIsSaving(true);
    setError("");

    try {
      await updateLearningProgressById(CURRICULUM_ID, "completed");

      setIsCompleted(true);
    } catch (error) {
      setError("学習進捗の更新に失敗しました。");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="mt-8">
      {/* 学習内容のチェック */}
      <h3 className="font-bold mb-4">学習内容のチェック</h3>

      <ul className="space-y-2">
        {checkItems.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm">
            <SquareCheck
              size={16}
              className="shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* 下向きの三角形 */}
      <div className="flex justify-center my-10">
        <div
          aria-hidden="true"
          className="w-0 h-0 border-l-[36px] border-r-[36px] border-t-[18px] border-l-transparent border-r-transparent border-t-gray-300"
        />
      </div>

      {/* 学習完了メッセージ */}
      <div className="text-center mb-10">
        <p className="text-theme-700 font-medium mb-4">
          Complete your mission !
        </p>

        <h2 className="text-xl sm:text-2xl font-bold mb-3">
          学習お疲れさまでした！
        </h2>

        <p className="text-sm leading-relaxed">
          これで、積立投資を始めるための基本的な学習は完了です。
        </p>
      </div>

      {/* 学習ガイド */}
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-bold">学習ガイド</h3>

          <span className="text-theme-700 font-bold">4 / 4 STEP</span>
        </div>

        {/* ステップバー */}
        <div className="grid grid-cols-4 gap-1 mb-6">
          {curriculums.map((curriculum) => (
            <div
              key={curriculum.id}
              className="h-1.5 bg-theme-700 rounded-full"
            />
          ))}
        </div>

        {/* これまでの学習内容 */}
        <div className="bg-gray-50 rounded-lg px-5 py-6">
          <h4 className="font-medium mb-5">これまでに学んだこと</h4>

          <div className="space-y-4">
            {curriculums.map((curriculum) => (
              <div
                key={curriculum.id}
                className="flex items-center gap-3 text-sm"
              >
                <CircleCheck
                  size={18}
                  strokeWidth={1.5}
                  className="text-theme-700 shrink-0"
                />

                <span className="text-gray-500 text-xs shrink-0">
                  STEP {String(curriculum.id).padStart(2, "0")}
                </span>

                <span>{curriculum.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 最後のメッセージ */}
      <div className="text-center my-10">
        <h3 className="font-bold text-lg mb-4">未来のために、小さな一歩を。</h3>

        <p className="text-sm leading-relaxed">
          資産形成は、少額からでも始めることができます。
          <br />
          これまでに学んだ知識を活かしながら、
          自分のペースで、無理のない資産形成を始めてみましょう。
        </p>
      </div>

      {/* ボタンエリア */}
      <div className="max-w-md mx-auto space-y-4">
        {error && <p className="text-sm text-red-500 text-center">{error}</p>}

        {/* 学習完了・ページ遷移ボタン */}
        <LearningCompleteButton curriculumId={CURRICULUM_ID} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            to="/learning"
            borderColor="border-gray-300"
            bgColor="bg-gray-100"
            textColor="text-gray-700"
            hoverBorderColor="hover:border-gray-400"
            hoverBgColor="hover:bg-gray-200"
            className="w-full py-3 text-sm"
          >
            カリキュラム一覧へ戻る
          </Button>

          <Button to="/" className="w-full py-3 text-sm">
            トップへ戻る
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
