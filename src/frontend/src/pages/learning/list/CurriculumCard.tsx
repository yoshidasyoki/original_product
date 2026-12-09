import { Link } from "react-router-dom";
import {
  Check,
  Minus,
  ArrowRight,
  ExternalLink,
  LoaderCircle,
} from "lucide-react";

import Button from "../../../components/Button";
import type { LearningStatus } from "../../../types/learningProgress";

type Curriculum = {
  id: number;
  step: string;
  title: string;
  description: string[];
  to: string;
  requiresAuth: boolean;
};

type CurriculumCardProps = {
  curriculum: Curriculum;
  status: LearningStatus;
  isAuthenticated: boolean;
  isLoading: boolean;
};

export default function CurriculumCard({
  curriculum,
  status,
  isAuthenticated,
  isLoading,
}: CurriculumCardProps) {
  const isRestricted = curriculum.requiresAuth && !isAuthenticated;

  return (
    <article
      className="
        border border-gray-300 rounded-xl
        px-5 py-6
        sm:px-8 md:px-12 md:py-7
        bg-white
      "
    >
      {/* タイトル・学習ステータス */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        {/* ログイン時のみステータスを表示 */}
        {isAuthenticated && (isLoading || status !== undefined) && (
          <span
            className={`
              inline-flex items-center justify-center gap-1
              rounded-full border
              px-4 py-1 min-w-20
              text-xs font-medium shrink-0
              ${
                !isLoading && status === "completed"
                  ? "bg-theme-100 border-theme-400 text-theme-700"
                  : "bg-gray-100 border-gray-300 text-gray-500"
              }
          `}
          >
            {isLoading ? (
              <>
                <LoaderCircle size={14} className="animate-spin" />
                取得中...
              </>
            ) : status === "completed" ? (
              <>
                <Check size={14} />
                完了
              </>
            ) : (
              <>
                <Minus size={8} />
                未着手
              </>
            )}
          </span>
        )}

        {/* ステップ番号 */}
        <span className="text-sm font-bold text-theme-700">
          STEP {curriculum.step}
        </span>

        {/* カリキュラムタイトル */}
        <h2 className="text-base md:text-lg font-bold text-theme-700">
          {curriculum.title}
        </h2>
      </div>

      {/* 未ログイン時のユーザー登録案内 */}
      {isRestricted && (
        <div className="mt-3 text-xs sm:text-sm text-gray-500">
          <p>※ ご利用にはログインが必要です。</p>
          <p>
            アカウントをお持ちでない方は
            <Link
              to="/users/create"
              className="
              inline-flex items-center gap-1
              mx-2 text-blue-500 underline
            "
            >
              <ExternalLink size={13} />
              こちら
            </Link>
            から
          </p>
        </div>
      )}

      {/* 説明文・開始ボタン */}
      <div
        className="
          flex flex-col md:flex-row
          md:items-end gap-4 mt-4
        "
      >
        <div className="flex-1 text-sm leading-relaxed text-gray-700">
          {curriculum.description.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className="flex justify-end shrink-0">
          <Button
            to={isRestricted ? undefined : curriculum.to}
            disabled={isRestricted}
            borderColor={isRestricted ? "border-gray-300" : "border-theme-400"}
            bgColor={isRestricted ? "bg-gray-300" : "bg-theme-400"}
            hoverBorderColor={
              isRestricted ? "border-gray-300" : "hover:border-theme-700"
            }
            hoverBgColor={
              isRestricted ? "border-gray-300" : "hover:bg-theme-700"
            }
            textColor="text-white"
            className="text-sm px-6 py-2"
          >
            始める
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </article>
  );
}
