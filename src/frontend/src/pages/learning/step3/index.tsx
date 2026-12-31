import IntroductionSection from "./IntroductionSection";
import FutureSimulationSection from "./FutureSimulationSection";
import PastSimulationSection from "./pastSimulation/PastSimulationSection";
import SummarySection from "./SummarySection";

export default function Step3Page() {
  return (
    <main className="max-w-5xl mx-auto px-5 sm:px-10 pt-12 pb-20">
      <IntroductionSection />

      <hr className="my-10 border-gray-200" />

      <FutureSimulationSection />

      <hr className="my-10 border-gray-200" />

      <PastSimulationSection />

      <SummarySection />
    </main>
  );
}
