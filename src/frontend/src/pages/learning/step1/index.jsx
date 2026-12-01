import IntroductionSection from "./IntroductionSection";
import SavingsSection from "./SavingsSection";
import AccumulationSection from "./AccumulationSection";
import NisaSection from "./NisaSection";
import SummarySection from "./SummarySection";

export default function Step1Page() {
  return (
    <main className="max-w-4xl mx-auto px-5 sm:px-8 py-10 md:py-16">
      {/* ページタイトル */}
      <div className="w-fit mx-auto mb-12 md:mb-16">
        <span className="text-sm font-bold text-theme-700">STEP01</span>

        <h1 className="mt-1 text-xl md:text-3xl font-medium">
          積立投資とNISAについての基礎を知ろう
        </h1>
      </div>

      {/* 各学習セクション */}
      <div className="divide-y divide-gray-200">
        <IntroductionSection />
        <SavingsSection />
        <AccumulationSection />
        <NisaSection />
        <SummarySection />
      </div>
    </main>
  );
}
