import { motion } from "framer-motion";
import { useState } from "react";
import { TrendingUp, Users, Globe, Newspaper } from "lucide-react";

interface AnalysisSectionProps {
  language: "en" | "fil";
}

type PerspectiveType = "economic" | "political" | "cultural" | "media" | null;

export default function AnalysisSection({ language }: AnalysisSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<PerspectiveType>(null);
  const [expandedCard, setExpandedCard] = useState<PerspectiveType>(null);

  const content = {
    en: {
      title: "Multi-Perspective Analysis",
      subtitle: "Understanding AI's impact through different lenses",
      filters: ["All", "Economic", "Political", "Cultural", "Media"],
    },
    fil: {
      title: "Pagsusuring Multi-Perspektibo",
      subtitle: "Pag-unawa sa epekto ng AI sa iba't ibang pananaw",
      filters: ["Lahat", "Ekonomiko", "Politikal", "Kultural", "Media"],
    },
  };

  const perspectives = [
    {
      id: "economic" as const,
      icon: TrendingUp,
      color: "bg-teal",
      title: { en: "Economic Impact", fil: "Epekto sa Ekonomiya" },
      summary: {
        en: "AI is reshaping job markets and creating new economic opportunities",
        fil: "Binabago ng AI ang mga merkado ng trabaho at lumilikha ng mga bagong oportunidad sa ekonomiya",
      },
      details: {
        en: "The Philippine economy faces both opportunities and challenges with AI adoption. While automation may displace certain jobs, it also creates demand for new skills in AI development, data analysis, and digital services. The BPO industry, a major economic driver, must adapt to AI-powered customer service solutions.",
        fil: "Ang ekonomiya ng Pilipinas ay nahaharap sa mga oportunidad at hamon sa pagtanggap ng AI. Habang maaaring mapalitan ng automation ang ilang trabaho, lumilikha rin ito ng pangangailangan para sa mga bagong kasanayan sa pagbuo ng AI, pagsusuri ng data, at digital na serbisyo. Ang industriya ng BPO, isang pangunahing tagapag-udyok ng ekonomiya, ay dapat umangkop sa mga solusyon sa customer service na pinapagana ng AI.",
      },
      stats: [
        { label: { en: "Jobs at Risk", fil: "Trabahong Nanganganib" }, value: "23%" },
        { label: { en: "New Opportunities", fil: "Bagong Oportunidad" }, value: "15M" },
        { label: { en: "GDP Growth Potential", fil: "Potensyal na Paglaki ng GDP" }, value: "+12%" },
      ],
    },
    {
      id: "political" as const,
      icon: Users,
      color: "bg-terracotta",
      title: { en: "Political Implications", fil: "Implikasyon sa Politika" },
      summary: {
        en: "AI influences governance, policy-making, and democratic processes",
        fil: "Nakakaimpluwensya ang AI sa pamamahala, paggawa ng patakaran, at demokratikong proseso",
      },
      details: {
        en: "AI technologies are being deployed in government services, from automated document processing to predictive analytics for public safety. However, concerns about surveillance, data privacy, and algorithmic bias in decision-making require careful regulation and oversight to protect citizens' rights.",
        fil: "Ang mga teknolohiya ng AI ay ginagamit sa mga serbisyo ng gobyerno, mula sa automated na pagproseso ng dokumento hanggang sa predictive analytics para sa kaligtasan ng publiko. Gayunpaman, ang mga alalahanin tungkol sa pagmamanman, privacy ng data, at algorithmic bias sa paggawa ng desisyon ay nangangailangan ng maingat na regulasyon at pangangasiwa upang protektahan ang mga karapatan ng mga mamamayan.",
      },
      stats: [
        { label: { en: "Gov't AI Projects", fil: "Proyekto ng Gobyerno" }, value: "47" },
        { label: { en: "Privacy Concerns", fil: "Alalahanin sa Privacy" }, value: "68%" },
        { label: { en: "Policy Gaps", fil: "Kakulangan sa Patakaran" }, value: "12" },
      ],
    },
    {
      id: "cultural" as const,
      icon: Globe,
      color: "bg-teal",
      title: { en: "Cultural Transformation", fil: "Pagbabago sa Kultura" },
      summary: {
        en: "AI is changing how Filipinos communicate, learn, and express themselves",
        fil: "Binabago ng AI kung paano nakikipag-ugnayan, natututo, at nagsasalita ang mga Pilipino",
      },
      details: {
        en: "From AI-powered language translation breaking down barriers to AI-generated content influencing creative industries, technology is reshaping Filipino cultural expression. Social media algorithms affect information consumption, while AI tools democratize content creation but also raise questions about authenticity and cultural preservation.",
        fil: "Mula sa AI-powered na pagsasalin ng wika na sumisira ng mga hadlang hanggang sa AI-generated na nilalaman na nakakaimpluwensya sa mga creative na industriya, binabago ng teknolohiya ang pagpapahayag ng kulturang Pilipino. Ang mga algorithm ng social media ay nakakaapekto sa pagkonsumo ng impormasyon, habang ang mga tool ng AI ay nagdedemokrasya ng paglikha ng nilalaman ngunit nagdudulot din ng mga tanong tungkol sa pagiging tunay at pagpapanatili ng kultura.",
      },
      stats: [
        { label: { en: "Digital Adoption", fil: "Pagtanggap ng Digital" }, value: "76%" },
        { label: { en: "Content Creators", fil: "Mga Lumikha ng Nilalaman" }, value: "2.3M" },
        { label: { en: "Language Barriers", fil: "Hadlang sa Wika" }, value: "-45%" },
      ],
    },
    {
      id: "media" as const,
      icon: Newspaper,
      color: "bg-terracotta",
      title: { en: "Media & Information", fil: "Media at Impormasyon" },
      summary: {
        en: "AI shapes how information is created, distributed, and consumed",
        fil: "Hinuhubog ng AI kung paano lumilikha, ipinamamahagi, at kinukonsumo ang impormasyon",
      },
      details: {
        en: "AI algorithms curate news feeds, recommend content, and even generate articles. While this increases efficiency and personalization, it also creates echo chambers and raises concerns about misinformation. Deepfakes and AI-generated content challenge traditional notions of truth and require new media literacy skills.",
        fil: "Ang mga algorithm ng AI ay nag-curate ng mga news feed, nagrerekomenda ng nilalaman, at kahit bumubuo ng mga artikulo. Habang pinapataas nito ang kahusayan at personalisasyon, lumilikha rin ito ng mga echo chamber at nagdudulot ng mga alalahanin tungkol sa maling impormasyon. Ang mga deepfake at AI-generated na nilalaman ay humahamong sa tradisyonal na mga ideya ng katotohanan at nangangailangan ng mga bagong kasanayan sa media literacy.",
      },
      stats: [
        { label: { en: "AI-Curated Content", fil: "Nilalaman na Curated ng AI" }, value: "89%" },
        { label: { en: "Misinformation Risk", fil: "Panganib ng Maling Info" }, value: "High" },
        { label: { en: "Fact-Check Demand", fil: "Pangangailangan sa Fact-Check" }, value: "+156%" },
      ],
    },
  ];

  const filteredPerspectives =
    selectedFilter === null
      ? perspectives
      : perspectives.filter((p) => p.id === selectedFilter);

  return (
    <section id="analysis" className="min-h-screen py-32 px-8 bg-cream paper-texture">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="font-display font-black text-6xl md:text-7xl mb-6 text-charcoal">
            {content[language].title}
          </h2>
          <p className="text-xl text-charcoal/70 mb-8" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
            {content[language].subtitle}
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3">
            {content[language].filters.map((filter, index) => {
              const filterValue: PerspectiveType = index === 0 ? null : perspectives[index - 1].id;
              return (
                <button
                  key={index}
                  onClick={() => setSelectedFilter(filterValue)}
                  className={`px-6 py-2 rounded-full font-mono text-sm transition-all ${
                    selectedFilter === filterValue
                      ? "bg-charcoal text-cream"
                      : "bg-charcoal/10 text-charcoal hover:bg-charcoal/20"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Perspective Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPerspectives.map((perspective, index) => {
            const Icon = perspective.icon;
            const isExpanded = expandedCard === perspective.id;

            return (
              <motion.div
                key={perspective.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden cursor-pointer"
                onClick={() => setExpandedCard(isExpanded ? null : perspective.id)}
              >
                <div className="p-8">
                  <div className={`${perspective.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                    <Icon className="w-8 h-8 text-cream" />
                  </div>

                  <h3 className="font-display font-bold text-3xl mb-4 text-charcoal">
                    {perspective.title[language]}
                  </h3>

                  <p className="text-charcoal/70 mb-6" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
                    {perspective.summary[language]}
                  </p>

                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <p className="text-charcoal/80 mb-6 leading-relaxed" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
                        {perspective.details[language]}
                      </p>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-4 pt-6 border-t border-charcoal/10">
                        {perspective.stats.map((stat, i) => (
                          <div key={i}>
                            <div className="font-mono text-2xl font-bold text-terracotta mb-1">
                              {stat.value}
                            </div>
                            <div className="font-mono text-xs text-charcoal/60">
                              {stat.label[language]}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  <button className="mt-4 font-mono text-sm text-terracotta hover:text-terracotta/80 transition-colors">
                    {isExpanded ? (language === "en" ? "Show Less" : "Ipakita ang Mas Kaunti") : (language === "en" ? "Read More" : "Magbasa Pa")}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
