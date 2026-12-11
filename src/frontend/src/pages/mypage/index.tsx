import LearningProgressSection from "./LearningProgressSection";
import AccountSection from "./AccountSection";
import AccountDeleteSection from "./AccountDeleteSection";

export default function MyPage() {
  return (
    <main className="w-full max-w-3xl mx-auto px-4 sm:px-8 py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-12">
        マイページ
      </h1>

      <div className="space-y-12 md:space-y-16">
        <LearningProgressSection />
        <AccountSection />
        <AccountDeleteSection />
      </div>
    </main>
  );
}
