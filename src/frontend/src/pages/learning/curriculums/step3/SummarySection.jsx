import { Lightbulb, ArrowRight } from "lucide-react";

import Button from "../../../../components/Button";
import LearningCompleteButton from "../../components/LearningCompleteButton";

const CURRICULUM_ID = 3;

export default function SummarySection() {
  return (
    <section className="pt-10 md:pt-12 pb-6">
      <div
        className="max-w-3xl mx-auto border border-gray-200
                rounded-xl p-5 sm:p-8 my-10"
      >
        <div className="flex items-start gap-3">
          <Lightbulb size={22} className="text-theme-300 shrink-0" />

          <div className="space-y-3">
            <h3 className="font-bold text-sm">
              シミュレーション結果を振り返ろう
            </h3>

            <ul className="list-disc pl-5 text-sm space-y-1">
              <li>暴落時には資産がどれくらい減少しましたか？</li>
              <li>
                暴落後も積立投資を続けた場合、 資産はどのように変化しましたか？
              </li>
              <li>
                積立期間を変えると、運用結果に どのような違いが生まれますか？
              </li>
            </ul>

            <p className="text-sm leading-relaxed">
              投資では資産が増える可能性がある一方で、
              元本割れするリスクもあります。
              価格変動を理解し、無理なく続けられる
              積立額や投資方法を考えてみましょう。
            </p>
          </div>
        </div>
      </div>

      {/* 学習完了・ページ遷移ボタン */}
      <div className="max-w-lg mx-auto mt-12 md:mt-16 space-y-4">
        <LearningCompleteButton curriculumId={CURRICULUM_ID} />

        {/* ページ遷移 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            to="/learning"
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
            次へ進む
            <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
}
