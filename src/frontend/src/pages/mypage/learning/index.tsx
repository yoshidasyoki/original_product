import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { SubmitEvent } from "react";
import { CircleAlert } from "lucide-react";

import { useFlashMessage } from "../../../contexts/FlashMessageContext";
import Button from "../../../components/Button";
import type {
  LearningStatus,
  CurriculumProgressResponse,
} from "../../../types/learningProgress";
import {
  getLearningProgress,
  updateLearningProgress,
} from "../../../api/learningProgress";

const statusOptions: { value: LearningStatus; label: string }[] = [
  { value: "not_started", label: "未着手" },
  { value: "completed", label: "完了" },
];

export default function LearningProgressEditPage() {
  const navigate = useNavigate();
  const { showFlashMessage } = useFlashMessage();

  const [curriculums, setCurriculums] = useState<CurriculumProgressResponse[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  // 学習進捗を取得
  useEffect(() => {
    async function fetchProgress() {
      try {
        const progress = await getLearningProgress();
        setCurriculums(progress);
      } catch (error) {
        console.error(error);
        setError("学習状況の取得に失敗しました。");
      } finally {
        setIsLoading(false);
      }
    }

    fetchProgress();
  }, []);

  // 完了済みのステップ数を取得
  const completedCount = curriculums.filter(
    (curriculum) => curriculum.status === "completed",
  ).length;

  // 学習進捗率を算出
  const progressRate =
    curriculums.length > 0
      ? Math.round((completedCount / curriculums.length) * 100)
      : 0;

  // 学習ステータスを変更
  function handleChange(id: number, status: LearningStatus) {
    setCurriculums((prev) => {
      return prev.map((curriculum) => {
        if (curriculum.id === id) {
          return {
            ...curriculum,
            status: status,
          };
        }

        return curriculum;
      });
    });
  }

  // 学習状況を一括更新
  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isSaving) return;

    setError("");
    setIsSaving(true);

    try {
      const requestData = curriculums.map((curriculum) => ({
        id: curriculum.id,
        status: curriculum.status,
      }));

      await updateLearningProgress(requestData);
      navigate("/mypage");
      showFlashMessage("success", "更新が完了しました");
    } catch (error) {
      console.error(error);
      setError("学習状況の更新に失敗しました。");

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="px-4 sm:px-6 pt-12 pb-20">
      <h1 className="text-2xl md:text-3xl font-bold text-center">
        学習状況の編集
      </h1>

      <div className="max-w-2xl mx-auto mt-12">
        <p className="text-sm md:text-base mb-5">
          各ステップの学習状況を変更できます。
        </p>

        {error && (
          <p className="flex justify-center items-center gap-2 bg-red-50 text-red-600 text-sm rounded-md p-4 mb-5">
            <CircleAlert size={18} className="shrink-0" />
            {error}
          </p>
        )}

        {isLoading ? (
          <p className="text-center text-gray-500 py-10">読み込み中...</p>
        ) : curriculums.length > 0 ? (
          <form onSubmit={handleSubmit}>
            {/* 学習進捗バー */}
            <div className="bg-gray-100 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm">学習進捗</span>

                <span className="text-theme-700 text-xl font-bold">
                  {progressRate}%
                </span>
              </div>

              <div
                role="progressbar"
                className="w-full h-2 bg-gray-200 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-theme-700 rounded-full transition-all duration-300"
                  style={{ width: `${progressRate}%` }}
                />
              </div>

              <p className="text-sm text-gray-500 mt-2">
                全{curriculums.length}ステップ中 {completedCount}ステップ完了
              </p>
            </div>

            {/* カリキュラム一覧 */}
            <div className="mt-2">
              {curriculums.map((curriculum, index) => (
                <fieldset
                  key={curriculum.id}
                  disabled={isSaving}
                  className="border-b border-gray-200 py-5 px-2"
                >
                  <legend className="sr-only">{curriculum.title}</legend>

                  <p className="text-xs font-bold text-theme-700">
                    STEP {String(index + 1).padStart(2, "0")}
                  </p>

                  <p className="font-medium mt-1">{curriculum.title}</p>

                  <div className="flex items-center gap-8 mt-3">
                    {statusOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`
                          flex items-center gap-2 cursor-pointer
                          text-sm
                          ${
                            curriculum.status === option.value
                              ? "text-theme-700 font-bold"
                              : "text-gray-500"
                          }
                        `}
                      >
                        <input
                          type="radio"
                          name={`curriculum-${curriculum.id}`}
                          value={option.value}
                          checked={curriculum.status === option.value}
                          onChange={() =>
                            handleChange(curriculum.id, option.value)
                          }
                          className="w-4 h-4 accent-theme-700 cursor-pointer"
                        />

                        {option.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>

            {/* 操作ボタン */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12">
              <Button
                type="button"
                to="/mypage"
                borderColor="border-gray-300"
                bgColor="bg-gray-100"
                textColor="text-gray-700"
                hoverBorderColor="hover:border-gray-400"
                hoverBgColor="hover:bg-gray-200"
                className="w-full py-3"
                disabled={isSaving}
              >
                キャンセル
              </Button>

              <Button
                type="submit"
                className="w-full py-3 disabled:opacity-50"
                disabled={isSaving}
              >
                {isSaving ? "保存中..." : "変更を保存"}
              </Button>
            </div>
          </form>
        ) : (
          <p className="text-center text-gray-500 py-10">
            学習状況を表示できませんでした。
          </p>
        )}
      </div>
    </main>
  );
}
