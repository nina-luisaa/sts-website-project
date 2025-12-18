import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface StickyNavigationProps {
  language: "en" | "fil";
  onLanguageToggle: () => void;
}

export default function StickyNavigation({ language, onLanguageToggle }: StickyNavigationProps) {
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const chapters = {
    en: ["Hero", "Timeline", "Analysis", "Fact Check", "Debate", "Solution"],
    fil: ["Simula", "Timeline", "Pagsusuri", "Katotohanan", "Debate", "Solusyon"],
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsVisible(scrollY > 400);

      // Determine active section based on scroll position
      const sections = ["hero", "timeline", "analysis", "fact-check", "debate", "solution"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && scrollY >= element.offsetTop - 200) {
          setActiveSection(i);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    const sections = ["hero", "timeline", "analysis", "fact-check", "debate", "solution"];
    const element = document.getElementById(sections[index]);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-cream/85 border-b border-charcoal/10"
      initial={{ y: -100 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          {chapters[language].map((chapter, index) => (
            <button
              key={index}
              onClick={() => scrollToSection(index)}
              className={`font-mono text-sm transition-colors ${
                activeSection === index
                  ? "text-terracotta font-semibold"
                  : "text-charcoal/60 hover:text-charcoal"
              }`}
            >
              {String(index + 1).padStart(2, "0")} {chapter}
            </button>
          ))}
        </div>

        <button
          onClick={onLanguageToggle}
          className="font-mono text-sm px-4 py-2 border border-charcoal/20 rounded-full hover:bg-charcoal/5 transition-colors"
        >
          {language === "en" ? "FIL" : "ENG"}
        </button>
      </div>

      {/* Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-terracotta"
        style={{
          width: `${((activeSection + 1) / chapters[language].length) * 100}%`,
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.nav>
  );
}
