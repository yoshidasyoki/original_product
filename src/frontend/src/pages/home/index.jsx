import { ArrowRight } from "lucide-react";

import Button from "../../components/Button";
import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import StepsSection from "./StepsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <StepsSection />

      <div className="flex justify-center px-6 pt-8 pb-20">
        <Button
          to="/learning/list"
          borderColor="border-theme-300"
          bgColor="bg-theme-300"
          hoverBorderColor="hover:border-theme-400"
          hoverBgColor="hover:bg-theme-400"
          textColor="text-white"
          className="text-lg px-16 py-3"
        >
          学習を始める
          <ArrowRight size={20} />
        </Button>
      </div>
    </>
  );
}
