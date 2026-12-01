import IntroductionSection from "./IntroductionSection";
import AccountSection from "./AccountSection";
import ProductSection from "./ProductSection";
import SummarySection from "./SummarySection";

export default function Step4Page() {
  return (
    <main className="max-w-4xl mx-auto px-6 sm:px-10 pt-12 pb-20">
      <IntroductionSection />

      <hr className="my-10 border-gray-200" />

      <AccountSection />

      <hr className="my-10 border-gray-200" />

      <ProductSection />

      <SummarySection />
    </main>
  );
}
