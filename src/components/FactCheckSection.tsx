import { motion } from "framer-motion";
import { useState } from "react";
import { Slider } from "@/components/ui/slider";

interface FactCheckSectionProps {
  language: "en" | "fil";
}

interface FactCheck {
  myth: { en: string; fil: string };
  fact: { en: string; fil: string };
}

const factChecks: FactCheck[] = [
  {
    myth: {
      en: "AI will replace all human jobs",
      fil: "Papalitan ng AI ang lahat ng trabaho ng tao",
    },
    fact: {
      en: "AI augments human capabilities and creates new job categories. While some roles may be automated, AI generates demand for AI trainers, ethicists, and human-AI collaboration specialists.",
      fil: "Pinapalakas ng AI ang mga kakayahan ng tao at lumilikha ng mga bagong kategorya ng trabaho. Habang maaaring ma-automate ang ilang tungkulin, ang AI ay bumubuo ng pangangailangan para sa mga tagapagsanay ng AI, ethicist, at espesyalista sa pakikipagtulungan ng tao at AI.",
    },
  },
  {
    myth: {
      en: "AI has human-like consciousness",
      fil: "Ang AI ay may kamalayan tulad ng tao",
    },
    fact: {
      en: "Current AI systems are sophisticated pattern recognition tools without consciousness, emotions, or self-awareness. They process data based on training, not genuine understanding.",
      fil: "Ang kasalukuyang mga sistema ng AI ay sopistikadong mga tool sa pagkilala ng pattern na walang kamalayan, emosyon, o pagkakakilanlan sa sarili. Pinoproseso nila ang data batay sa pagsasanay, hindi tunay na pag-unawa.",
    },
  },
  {
    myth: {
      en: "AI is completely objective and unbiased",
      fil: "Ang AI ay ganap na layunin at walang kinikilingan",
    },
    fact: {
      en: "AI systems reflect biases present in their training data and design choices. Algorithmic bias can perpetuate or amplify societal inequalities if not carefully monitored and corrected.",
      fil: "Ang mga sistema ng AI ay sumasalamin sa mga bias na naroroon sa kanilang training data at mga pagpili sa disenyo. Ang algorithmic bias ay maaaring magpatuloy o palakasin ang mga hindi pagkakapantay-pantay sa lipunan kung hindi maingat na sinusubaybayan at itinatama.",
    },
  },
  {
    myth: {
      en: "AI development is only for tech giants",
      fil: "Ang pagbuo ng AI ay para lamang sa mga tech giant",
    },
    fact: {
      en: "Open-source AI tools and cloud platforms democratize AI development. Filipino developers, startups, and researchers can build AI solutions tailored to local needs and contexts.",
      fil: "Ang mga open-source na tool ng AI at cloud platform ay nagdedemokrasya ng pagbuo ng AI. Ang mga developer, startup, at mananaliksik ng Pilipino ay maaaring bumuo ng mga solusyon sa AI na inangkop sa mga lokal na pangangailangan at konteksto.",
    },
  },
];

export default function FactCheckSection({ language }: FactCheckSectionProps) {
  const [sliderValues, setSliderValues] = useState<number[]>(factChecks.map(() => 50));

  const content = {
    en: {
      title: "Fact vs. Fiction",
      subtitle: "Separating AI myths from reality",
      myth: "Myth",
      fact: "Fact",
    },
    fil: {
      title: "Katotohanan vs. Kathang-isip",
      subtitle: "Paghihiwalay ng mga mito ng AI mula sa katotohanan",
      myth: "Mito",
      fact: "Katotohanan",
    },
  };

  return (
    <section id="fact-check" className="min-h-screen py-32 px-8 bg-charcoal text-cream">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h2 className="font-display font-black text-6xl md:text-7xl mb-6">
            {content[language].title}
          </h2>
          <p className="text-xl text-cream/70" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
            {content[language].subtitle}
          </p>
        </motion.div>

        <div className="space-y-16">
          {factChecks.map((check, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-cream/5 backdrop-blur-sm rounded-2xl p-8 border border-cream/10"
            >
              {/* Comparison Container */}
              <div className="relative mb-8">
                <div className="grid grid-cols-2 gap-8">
                  {/* Myth Side */}
                  <div
                    className="transition-opacity duration-300"
                    style={{ opacity: 1 - sliderValues[index] / 100 }}
                  >
                    <div className="inline-block px-4 py-1 bg-terracotta/20 text-terracotta rounded-full font-mono text-xs mb-4">
                      {content[language].myth}
                    </div>
                    <p className="text-lg leading-relaxed" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
                      {check.myth[language]}
                    </p>
                  </div>

                  {/* Fact Side */}
                  <div
                    className="transition-opacity duration-300"
                    style={{ opacity: sliderValues[index] / 100 }}
                  >
                    <div className="inline-block px-4 py-1 bg-teal/20 text-teal rounded-full font-mono text-xs mb-4">
                      {content[language].fact}
                    </div>
                    <p className="text-lg leading-relaxed" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
                      {check.fact[language]}
                    </p>
                  </div>
                </div>

                {/* Divider Line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-cream/30 transition-all duration-300"
                  style={{ left: `${sliderValues[index]}%` }}
                />
              </div>

              {/* Slider */}
              <div className="relative">
                <Slider
                  value={[sliderValues[index]]}
                  onValueChange={(value) => {
                    const newValues = [...sliderValues];
                    newValues[index] = value[0];
                    setSliderValues(newValues);
                  }}
                  max={100}
                  step={1}
                  className="cursor-grab active:cursor-grabbing"
                />
                <div className="flex justify-between mt-2 font-mono text-xs text-cream/50">
                  <span>{content[language].myth}</span>
                  <span>{content[language].fact}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
