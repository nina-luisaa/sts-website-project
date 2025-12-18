import { motion } from "framer-motion";
import { useState } from "react";
import { ThumbsUp, ThumbsDown } from "lucide-react";

interface DebateSectionProps {
  language: "en" | "fil";
}

interface Argument {
  title: { en: string; fil: string };
  points: Array<{ en: string; fil: string }>;
  evidence: { en: string; fil: string };
}

export default function DebateSection({ language }: DebateSectionProps) {
  const [selectedSide, setSelectedSide] = useState<"pro" | "anti" | null>(null);

  const content = {
    en: {
      title: "The Great AI Debate",
      subtitle: "Exploring different perspectives on AI's role in society",
      pro: "Pro-AI Position",
      anti: "Anti-AI Position",
      evidence: "Supporting Evidence",
    },
    fil: {
      title: "Ang Dakilang Debate sa AI",
      subtitle: "Paggalugad ng iba't ibang pananaw sa papel ng AI sa lipunan",
      pro: "Posisyon na Pro-AI",
      anti: "Posisyon na Anti-AI",
      evidence: "Sumusuportang Ebidensya",
    },
  };

  const proArguments: Argument = {
    title: { en: "AI as Progress", fil: "AI bilang Pag-unlad" },
    points: [
      {
        en: "AI accelerates scientific discovery and medical breakthroughs, potentially saving millions of lives",
        fil: "Pinabibilis ng AI ang siyentipikong pagtuklas at mga breakthrough sa medisina, na maaaring makaligtas ng milyun-milyong buhay",
      },
      {
        en: "Automation frees humans from repetitive tasks, allowing focus on creative and strategic work",
        fil: "Ang automation ay naglalaya sa mga tao mula sa paulit-ulit na gawain, na nagbibigay-daan sa pokus sa creative at strategic na trabaho",
      },
      {
        en: "AI democratizes access to education, healthcare, and financial services in underserved communities",
        fil: "Ang AI ay nagdedemokrasya ng access sa edukasyon, healthcare, at financial services sa mga komunidad na kulang sa serbisyo",
      },
      {
        en: "Economic growth through AI innovation creates new industries and employment opportunities",
        fil: "Ang paglaki ng ekonomiya sa pamamagitan ng innovation ng AI ay lumilikha ng mga bagong industriya at oportunidad sa trabaho",
      },
    ],
    evidence: {
      en: "Studies show AI-assisted diagnosis improves accuracy by 20-30%. The Philippines' digital economy could grow by $50B with AI adoption. Educational AI tools have increased learning outcomes by 35% in pilot programs.",
      fil: "Ang mga pag-aaral ay nagpapakita na ang diagnosis na tumutulong sa AI ay nagpapabuti ng katumpakan ng 20-30%. Ang digital economy ng Pilipinas ay maaaring lumaki ng $50B sa pagtanggap ng AI. Ang mga educational AI tool ay nagpataas ng mga resulta ng pag-aaral ng 35% sa mga pilot program.",
    },
  };

  const antiArguments: Argument = {
    title: { en: "AI as Risk", fil: "AI bilang Panganib" },
    points: [
      {
        en: "Job displacement threatens economic stability, particularly in developing nations like the Philippines",
        fil: "Ang pagkalugi ng trabaho ay nagbabanta sa katatagan ng ekonomiya, lalo na sa mga umuunlad na bansa tulad ng Pilipinas",
      },
      {
        en: "Algorithmic bias perpetuates discrimination and inequality in critical systems like hiring and lending",
        fil: "Ang algorithmic bias ay nagpapatuloy ng diskriminasyon at hindi pagkakapantay-pantay sa mga kritikal na sistema tulad ng pag-hire at pagpapautang",
      },
      {
        en: "Privacy erosion through surveillance and data collection undermines fundamental human rights",
        fil: "Ang pagkasira ng privacy sa pamamagitan ng pagmamanman at pagkolekta ng data ay sumisira sa mga pangunahing karapatan ng tao",
      },
      {
        en: "Concentration of AI power in tech corporations creates dangerous monopolies and reduces democratic control",
        fil: "Ang konsentrasyon ng kapangyarihan ng AI sa mga tech corporation ay lumilikha ng mapanganib na monopolyo at binabawasan ang demokratikong kontrol",
      },
    ],
    evidence: {
      en: "23% of Philippine jobs are at high risk of automation. AI facial recognition systems show 35% higher error rates for darker skin tones. Data breaches affected 87M Filipinos in 2022. Top 5 tech companies control 80% of AI research.",
      fil: "Ang 23% ng mga trabaho sa Pilipinas ay nasa mataas na panganib ng automation. Ang mga sistema ng facial recognition ng AI ay nagpapakita ng 35% na mas mataas na rate ng error para sa mas madilim na kulay ng balat. Ang mga data breach ay nakaapekto sa 87M na Pilipino noong 2022. Ang nangungunang 5 tech company ay kumokontrol ng 80% ng pananaliksik sa AI.",
    },
  };

  return (
    <section id="debate" className="min-h-screen py-32 px-8 bg-cream paper-texture">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h2 className="font-display font-black text-6xl md:text-7xl mb-6 text-charcoal">
            {content[language].title}
          </h2>
          <p className="text-xl text-charcoal/70" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
            {content[language].subtitle}
          </p>
        </motion.div>

        {/* Split Screen Debate */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Pro-AI Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`bg-teal/10 rounded-2xl p-8 border-2 transition-all cursor-pointer ${
              selectedSide === "pro" ? "border-teal shadow-2xl" : "border-teal/20 hover:border-teal/40"
            }`}
            onClick={() => setSelectedSide(selectedSide === "pro" ? null : "pro")}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-teal rounded-2xl flex items-center justify-center">
                <ThumbsUp className="w-8 h-8 text-cream" />
              </div>
              <div>
                <div className="font-mono text-xs text-teal mb-1">{content[language].pro}</div>
                <h3 className="font-display font-bold text-2xl text-charcoal">
                  {proArguments.title[language]}
                </h3>
              </div>
            </div>

            <ul className="space-y-4 mb-6">
              {proArguments.points.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-3"
                >
                  <span className="text-teal font-bold mt-1">•</span>
                  <span className="text-charcoal/80 leading-relaxed" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
                    {point[language]}
                  </span>
                </motion.li>
              ))}
            </ul>

            {selectedSide === "pro" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="pt-6 border-t border-teal/20"
              >
                <div className="font-mono text-xs text-teal mb-2">{content[language].evidence}</div>
                <p className="text-charcoal/70 leading-relaxed" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
                  {proArguments.evidence[language]}
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Anti-AI Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`bg-terracotta/10 rounded-2xl p-8 border-2 transition-all cursor-pointer ${
              selectedSide === "anti" ? "border-terracotta shadow-2xl" : "border-terracotta/20 hover:border-terracotta/40"
            }`}
            onClick={() => setSelectedSide(selectedSide === "anti" ? null : "anti")}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-terracotta rounded-2xl flex items-center justify-center">
                <ThumbsDown className="w-8 h-8 text-cream" />
              </div>
              <div>
                <div className="font-mono text-xs text-terracotta mb-1">{content[language].anti}</div>
                <h3 className="font-display font-bold text-2xl text-charcoal">
                  {antiArguments.title[language]}
                </h3>
              </div>
            </div>

            <ul className="space-y-4 mb-6">
              {antiArguments.points.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-3"
                >
                  <span className="text-terracotta font-bold mt-1">•</span>
                  <span className="text-charcoal/80 leading-relaxed" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
                    {point[language]}
                  </span>
                </motion.li>
              ))}
            </ul>

            {selectedSide === "anti" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="pt-6 border-t border-terracotta/20"
              >
                <div className="font-mono text-xs text-terracotta mb-2">{content[language].evidence}</div>
                <p className="text-charcoal/70 leading-relaxed" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
                  {antiArguments.evidence[language]}
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Neutral Conclusion */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center max-w-3xl mx-auto"
        >
          <p className="text-lg text-charcoal/70 leading-relaxed" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
            {language === "en"
              ? "The reality lies in nuanced understanding. AI is neither purely beneficial nor entirely harmful—its impact depends on how we develop, regulate, and deploy it. The solution requires balanced policies, ethical frameworks, and inclusive participation in shaping AI's future."
              : "Ang katotohanan ay nasa nuanced na pag-unawa. Ang AI ay hindi purong kapaki-pakinabang o ganap na nakakapinsala—ang epekto nito ay nakasalalay sa kung paano natin ito binubuo, rineregula, at inilulunsad. Ang solusyon ay nangangailangan ng balanseng mga patakaran, etikal na balangkas, at inklusibong partisipasyon sa paghubog ng kinabukasan ng AI."}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
