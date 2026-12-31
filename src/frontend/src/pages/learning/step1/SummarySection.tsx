import { BookOpen, ArrowRight } from "lucide-react";

import { useAuth } from "../../../contexts/AuthContext";
import Button from "../../../components/Button";
import LearningCompleteButton from "../components/LearningCompleteButton";

const CURRICULUM_ID = 1;

export default function SummarySection() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="pt-10 md:pt-12 pb-6">
      <div className="w-fit max-w-full mx-auto text-left">
        <h2 className="text-lg md:text-xl font-bold mb-6">
          まずは資産形成の第一歩を
        </h2>

        <p className="text-sm md:text-base leading-relaxed">
          貯金で生活の安心を確保しながら、 積立投資とNISAを活用することで、
          将来に向けた資産形成を目指せます。
          <br />
          大切なのは、最初から大きな金額を 投資することではありません。
          <br />
          次のステップでは、自分が毎月いくら 投資できるか考えてみましょう。
        </p>

        {/* おすすめサイト */}
        <div className="mt-8">
          <h3 className="flex items-center gap-3 font-bold mb-3">
            <BookOpen size={22} className="text-theme-700 shrink-0" />

            <span className="text-sm md:text-base">
              もっと詳しく知りたい方へおすすめサイト
            </span>
          </h3>

          <a
            href="https://www.fsa.go.jp/policy/nisa2/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm underline hover:text-theme-700"
          >
            金融庁：NISA特設ウェブサイト
          </a>
        </div>

        {/* 学習完了・ページ遷移ボタン */}
        <div className="max-w-lg mx-auto mt-12 md:mt-16 space-y-4">
          <LearningCompleteButton curriculumId={CURRICULUM_ID} />

          {/* ページ遷移 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button
              to="/learning/list"
              borderColor="border-gray-300"
              bgColor="bg-gray-200"
              textColor="text-gray-700"
              hoverBorderColor="hover:border-gray-400"
              hoverBgColor="hover:bg-gray-300"
              className="px-3 py-3 text-sm"
            >
              カリキュラム一覧へ戻る
            </Button>

            <Button to="/learning/step2" className="px-3 py-3 text-sm">
              {isAuthenticated ? "次へ進む" : "ログインして次へ進む"}
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
