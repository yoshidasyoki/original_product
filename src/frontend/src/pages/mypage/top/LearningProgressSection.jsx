import { useState, useEffect } from "react";
import { Check, Minus } from "lucide-react";

import { getLearningProgress } from "../../../api/learningProgress";
import Button from "../../../components/Button";

export default function LearningProgressSection() {
  const [curriculums, setCurriculums] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // 学習進捗を取得
  useEffect(() => {
    async function fetchProgress() {
      try {
        const response = await getLearningProgress();
        setCurriculums(response.data);
      } catch (error) {
        setError("学習進捗の取得に失敗しました。");
      } finally {
        setIsLoading(false);
      }
    }

    fetchProgress();
  }, []);

  // 完了したカリキュラム数を取得
  const completedCount = curriculums.filter(
    (curriculum) => curriculum.status === "completed",
  ).length;

  // 学習進捗率を計算
  const progressRate =
    curriculums.length > 0
      ? Math.round((completedCount / curriculums.length) * 100)
      : 0;

  return (
    <section>
      <h2 className="text-xl font-medium mb-6">学習状態</h2>

      {isLoading ? (
        <p className="text-sm text-gray-500">学習進捗を取得しています...</p>
      ) : error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : (
        <div className="px-0 sm:px-5">
          {/* 学習進捗バー */}
          <div className="bg-gray-50 rounded-lg p-4 mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="font-medium">学習進捗</span>

              <span className="text-xl font-bold text-green-600">
                {progressRate}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="学習進捗"
              aria-valuenow={progressRate}
              aria-valuemin={0}
              aria-valuemax={100}
              className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden"
            >
              <div
                className="h-full bg-green-600 rounded-full transition-all duration-500"
                style={{ width: `${progressRate}%` }}
              />
            </div>

            <p className="text-xs text-gray-500 mt-3">
              {curriculums.length}ステップ中 {completedCount}ステップ完了
            </p>
          </div>

          {/* カリキュラム一覧 */}
          <div className="space-y-4">
            {curriculums.map((curriculum, index) => {
              const isCompleted = curriculum.status === "completed";

              return (
                <div
                  key={curriculum.id}
                  className="flex items-center gap-3 sm:gap-5"
                >
                  {/* 学習ステータス */}
                  <span
                    className={`
                      inline-flex items-center justify-center gap-1
                      w-20 shrink-0 py-1 rounded-full border text-xs
                      ${
                        isCompleted
                          ? "bg-green-50 border-green-300 text-green-700"
                          : "bg-gray-100 border-gray-300 text-gray-500"
                      }
                    `}
                  >
                    {isCompleted ? (
                      <>
                        <Check size={12} />
                        完了
                      </>
                    ) : (
                      <>
                        <Minus size={12} />
                        未着手
                      </>
                    )}
                  </span>

                  {/* STEP番号 */}
                  <span className="text-xs text-gray-500 shrink-0">
                    STEP{String(index + 1).padStart(2, "0")}
                  </span>

                  {/* カリキュラム名 */}
                  <span className="text-sm sm:text-base">
                    {curriculum.title}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 編集ボタン */}
          <div className="flex justify-end mt-6">
            <Button
              to="/mypage/learning"
              borderColor="border-gray-300"
              bgColor="bg-gray-100"
              textColor="text-gray-700"
              hoverBorderColor="hover:border-gray-400"
              hoverBgColor="hover:bg-gray-200"
              className="px-6 py-2 text-sm"
            >
              編集する
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
