import { useState } from "react";
import HeroSection from "./HeroSection";
import StickyNavigation from "./StickyNavigation";
import TimelineSection from "./TimelineSection";
import AnalysisSection from "./AnalysisSection";
import FactCheckSection from "./FactCheckSection";
import DebateSection from "./DebateSection";
import SolutionSection from "./SolutionSection";

function Home() {
  const [language, setLanguage] = useState<"en" | "fil">("en");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "fil" : "en"));
  };

  return (
    <div className="relative">
      <StickyNavigation language={language} onLanguageToggle={toggleLanguage} />
      
      <div id="hero">
        <HeroSection language={language} />
      </div>
      
      <TimelineSection language={language} />
      
      <AnalysisSection language={language} />
      
      <FactCheckSection language={language} />
      
      <DebateSection language={language} />
      
      <SolutionSection language={language} />
    </div>
  );
}

export default Home;
