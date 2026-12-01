import IntroductionSection from "./IntroductionSection";
import FutureSimulationSection from "./FutureSimulationSection";
import PastSimulationSection from "./PastSimulationSection";
import SummarySection from "./SummarySection";

export default function Step3Page() {
  return (
    <main className="max-w-5xl mx-auto px-5 sm:px-10 pt-12 pb-20">
      {/* ページタイトル */}
      <div className="w-fit mx-auto mb-12">
        <p className="text-theme-700 font-bold text-sm">STEP03</p>
        <h1 className="text-xl md:text-2xl font-medium mt-1">
          シミュレーションで将来の資産を予測しよう
        </h1>
      </div>

      <IntroductionSection />

      <hr className="my-10 border-gray-200" />

      <FutureSimulationSection />

      <hr className="my-10 border-gray-200" />

      <PastSimulationSection />

      <SummarySection />
    </main>
  );
}
