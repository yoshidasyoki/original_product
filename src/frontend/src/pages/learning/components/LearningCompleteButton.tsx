import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Check } from "lucide-react";

import { useAuth } from "../../../contexts/AuthContext";
import Button from "../../../components/Button";

import {
  getLearningProgressById,
  updateLearningProgressById,
} from "../../../api/learningProgress";

export default function LearningCompleteButton({ curriculumId }: { curriculumId: number }) {
  const { user } = useAuth();

  return (
    <ProgressButton
      key={`${user?.id}:${curriculumId}`}
      curriculumId={curriculumId}
    />
  );
}

function ProgressButton({ curriculumId }: { curriculumId: number }) {
  const location = useLocation();

  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();

  const [isCompleted, setIsCompleted] = useState(false);
  const [isProgressLoading, setIsProgressLoading] = useState(isAuthenticated);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  // 学習進捗を取得
  useEffect(() => {
    if (!isAuthenticated) return;

    async function fetchProgress() {
      try {
        const progress = await getLearningProgressById(curriculumId);
        setIsCompleted(progress?.status === "completed");
      } catch {
        setError("学習進捗の取得に失敗しました。");
      } finally {
        setIsProgressLoading(false);
      }
    }

    fetchProgress();
  }, [isAuthenticated, curriculumId]);

  // 学習完了ボタンの有効・無効判定
  const canSubmit =
    isAuthenticated &&
    !isAuthLoading &&
    !isProgressLoading &&
    !isCompleted &&
    !isSaving;

  // 学習完了を記録
  async function handleComplete() {
    if (!canSubmit) return;

    setIsSaving(true);
    setError("");

    try {
      await updateLearningProgressById(curriculumId, "completed");
      setIsCompleted(true);
    } catch {
      setError("学習完了の記録に失敗しました。");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-3">
      <Button
        type="button"
        onClick={handleComplete}
        disabled={!canSubmit}
        borderColor={
          canSubmit || isCompleted ? "border-theme-700" : "border-gray-300"
        }
        bgColor={canSubmit || isCompleted ? "bg-white" : "bg-gray-100"}
        textColor={
          canSubmit || isCompleted ? "text-theme-700" : "text-gray-400"
        }
        hoverBorderColor=""
        hoverBgColor={canSubmit ? "hover:bg-theme-50" : ""}
        className="w-full px-4 py-3 text-sm"
      >
        {isCompleted && <Check size={18} />}

        {isAuthLoading || isProgressLoading
          ? "読み込み中..."
          : isSaving
            ? "記録中..."
            : isCompleted
              ? "学習完了済み"
              : "学習完了を記録する"}
      </Button>

      {/* 未ログイン時の案内 */}
      {!isAuthLoading && !isAuthenticated && (
        <p className="text-xs text-center text-gray-500">
          学習記録を保存するには
          <Link
            to="/login"
            state={{ from: location.pathname }}
            className="underline text-theme-700"
          >
            ログイン
          </Link>
          が必要です。
        </p>
      )}

      {/* エラーメッセージ */}
      {error && (
        <p role="alert" className="text-sm text-center text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
