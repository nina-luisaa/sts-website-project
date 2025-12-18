import { motion } from "framer-motion";
import { useState } from "react";
import { GraduationCap, Users, Target, TrendingUp } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface SolutionSectionProps {
  language: "en" | "fil";
}

export default function SolutionSection({ language }: SolutionSectionProps) {
  const [selectedRegion, setSelectedRegion] = useState("ncr");
  const [selectedIndustry, setSelectedIndustry] = useState("education");

  const content = {
    en: {
      title: "The Path Forward",
      subtitle: "A comprehensive AI literacy program for the Philippines",
      calculator: "Impact Calculator",
      region: "Select Region",
      industry: "Select Industry",
      projectedImpact: "Projected Impact",
      roadmap: "Implementation Roadmap",
    },
    fil: {
      title: "Ang Daan Pasulong",
      subtitle: "Isang komprehensibong programa sa AI literacy para sa Pilipinas",
      calculator: "Calculator ng Epekto",
      region: "Pumili ng Rehiyon",
      industry: "Pumili ng Industriya",
      projectedImpact: "Inaasahang Epekto",
      roadmap: "Roadmap ng Pagpapatupad",
    },
  };

  const regions = [
    { value: "ncr", label: { en: "National Capital Region", fil: "National Capital Region" } },
    { value: "luzon", label: { en: "Luzon", fil: "Luzon" } },
    { value: "visayas", label: { en: "Visayas", fil: "Visayas" } },
    { value: "mindanao", label: { en: "Mindanao", fil: "Mindanao" } },
  ];

  const industries = [
    { value: "education", label: { en: "Education", fil: "Edukasyon" } },
    { value: "healthcare", label: { en: "Healthcare", fil: "Kalusugan" } },
    { value: "bpo", label: { en: "BPO/IT", fil: "BPO/IT" } },
    { value: "agriculture", label: { en: "Agriculture", fil: "Agrikultura" } },
  ];

  const impactMetrics = {
    ncr: {
      education: { trained: "250K", jobs: "15K", growth: "+18%" },
      healthcare: { trained: "180K", jobs: "12K", growth: "+22%" },
      bpo: { trained: "320K", jobs: "25K", growth: "+28%" },
      agriculture: { trained: "45K", jobs: "3K", growth: "+8%" },
    },
    luzon: {
      education: { trained: "180K", jobs: "10K", growth: "+15%" },
      healthcare: { trained: "120K", jobs: "8K", growth: "+18%" },
      bpo: { trained: "150K", jobs: "12K", growth: "+20%" },
      agriculture: { trained: "95K", jobs: "7K", growth: "+12%" },
    },
    visayas: {
      education: { trained: "120K", jobs: "7K", growth: "+14%" },
      healthcare: { trained: "85K", jobs: "5K", growth: "+16%" },
      bpo: { trained: "110K", jobs: "9K", growth: "+19%" },
      agriculture: { trained: "78K", jobs: "6K", growth: "+11%" },
    },
    mindanao: {
      education: { trained: "95K", jobs: "5K", growth: "+12%" },
      healthcare: { trained: "65K", jobs: "4K", growth: "+14%" },
      bpo: { trained: "75K", jobs: "6K", growth: "+16%" },
      agriculture: { trained: "110K", jobs: "8K", growth: "+15%" },
    },
  };

  const currentMetrics = impactMetrics[selectedRegion as keyof typeof impactMetrics][selectedIndustry as keyof typeof impactMetrics.ncr];

  const pillars = [
    {
      icon: GraduationCap,
      title: { en: "Education Integration", fil: "Integrasyon sa Edukasyon" },
      description: {
        en: "Integrate AI literacy into K-12 and higher education curricula, training teachers and developing localized learning materials.",
        fil: "Isama ang AI literacy sa K-12 at mas mataas na kurikulum ng edukasyon, pagsasanay ng mga guro at pagbuo ng mga lokal na materyales sa pag-aaral.",
      },
    },
    {
      icon: Users,
      title: { en: "Community Programs", fil: "Mga Programa sa Komunidad" },
      description: {
        en: "Establish community learning centers offering free AI workshops, mentorship programs, and hands-on training for all ages.",
        fil: "Magtayo ng mga sentro ng pag-aaral sa komunidad na nag-aalok ng libreng mga workshop sa AI, mga programa ng mentorship, at hands-on na pagsasanay para sa lahat ng edad.",
      },
    },
    {
      icon: Target,
      title: { en: "Industry Partnerships", fil: "Pakikipagtulungan sa Industriya" },
      description: {
        en: "Collaborate with businesses to create upskilling programs, internships, and certification pathways aligned with market needs.",
        fil: "Makipagtulungan sa mga negosyo upang lumikha ng mga programa sa upskilling, internship, at mga landas ng sertipikasyon na nakahanay sa mga pangangailangan ng merkado.",
      },
    },
    {
      icon: TrendingUp,
      title: { en: "Policy Framework", fil: "Balangkas ng Patakaran" },
      description: {
        en: "Develop ethical AI guidelines, data protection regulations, and incentives for responsible AI development and deployment.",
        fil: "Bumuo ng mga etikal na gabay sa AI, mga regulasyon sa proteksyon ng data, at mga insentibo para sa responsableng pagbuo at paglulunsad ng AI.",
      },
    },
  ];

  const roadmapPhases = [
    {
      phase: "1",
      duration: { en: "Months 1-6", fil: "Buwan 1-6" },
      title: { en: "Foundation", fil: "Pundasyon" },
      tasks: {
        en: ["Curriculum development", "Teacher training", "Infrastructure setup"],
        fil: ["Pagbuo ng kurikulum", "Pagsasanay ng guro", "Pag-setup ng imprastraktura"],
      },
    },
    {
      phase: "2",
      duration: { en: "Months 7-12", fil: "Buwan 7-12" },
      title: { en: "Pilot Launch", fil: "Pilot na Paglulunsad" },
      tasks: {
        en: ["Regional pilot programs", "Community workshops", "Industry partnerships"],
        fil: ["Mga rehiyonal na pilot program", "Mga workshop sa komunidad", "Pakikipagtulungan sa industriya"],
      },
    },
    {
      phase: "3",
      duration: { en: "Year 2", fil: "Taon 2" },
      title: { en: "Scale Up", fil: "Pag-scale Up" },
      tasks: {
        en: ["Nationwide rollout", "Certification programs", "Impact assessment"],
        fil: ["Nationwide na rollout", "Mga programa ng sertipikasyon", "Pagsusuri ng epekto"],
      },
    },
    {
      phase: "4",
      duration: { en: "Year 3+", fil: "Taon 3+" },
      title: { en: "Sustainability", fil: "Sustainability" },
      tasks: {
        en: ["Continuous improvement", "Advanced programs", "Regional leadership"],
        fil: ["Patuloy na pagpapabuti", "Mga advanced na programa", "Rehiyonal na pamumuno"],
      },
    },
  ];

  return (
    <section id="solution" className="min-h-screen py-32 px-8 bg-gradient-to-b from-cream to-teal/10">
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
          <p className="text-xl text-charcoal/70 max-w-3xl mx-auto" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
            {content[language].subtitle}
          </p>
        </motion.div>

        {/* Four Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-teal rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-cream" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3 text-charcoal">
                  {pillar.title[language]}
                </h3>
                <p className="text-charcoal/70 text-sm leading-relaxed" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
                  {pillar.description[language]}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Impact Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl p-8 shadow-xl mb-20"
        >
          <h3 className="font-display font-bold text-3xl mb-6 text-charcoal">
            {content[language].calculator}
          </h3>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="font-mono text-sm text-charcoal/70 mb-2 block">
                {content[language].region}
              </label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {regions.map((region) => (
                    <SelectItem key={region.value} value={region.value}>
                      {region.label[language]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="font-mono text-sm text-charcoal/70 mb-2 block">
                {content[language].industry}
              </label>
              <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((industry) => (
                    <SelectItem key={industry.value} value={industry.value}>
                      {industry.label[language]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="border-t border-charcoal/10 pt-6">
            <h4 className="font-mono text-sm text-charcoal/70 mb-4">
              {content[language].projectedImpact}
            </h4>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="font-display text-4xl font-bold text-teal mb-2">
                  {currentMetrics.trained}
                </div>
                <div className="font-mono text-xs text-charcoal/60">
                  {language === "en" ? "People Trained" : "Mga Taong Sinanay"}
                </div>
              </div>
              <div>
                <div className="font-display text-4xl font-bold text-terracotta mb-2">
                  {currentMetrics.jobs}
                </div>
                <div className="font-mono text-xs text-charcoal/60">
                  {language === "en" ? "New Jobs Created" : "Bagong Trabahong Nalikha"}
                </div>
              </div>
              <div>
                <div className="font-display text-4xl font-bold text-charcoal mb-2">
                  {currentMetrics.growth}
                </div>
                <div className="font-mono text-xs text-charcoal/60">
                  {language === "en" ? "Productivity Growth" : "Paglaki ng Produktibidad"}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Implementation Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="font-display font-bold text-4xl mb-12 text-charcoal text-center">
            {content[language].roadmap}
          </h3>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-8 left-0 right-0 h-1 bg-charcoal/10 hidden md:block" />

            <div className="grid md:grid-cols-4 gap-8">
              {roadmapPhases.map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Phase Number */}
                  <div className="w-16 h-16 bg-teal rounded-full flex items-center justify-center mb-4 mx-auto relative z-10 shadow-lg">
                    <span className="font-display text-2xl font-bold text-cream">
                      {phase.phase}
                    </span>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <div className="font-mono text-xs text-teal mb-2">
                      {phase.duration[language]}
                    </div>
                    <h4 className="font-display font-bold text-xl mb-4 text-charcoal">
                      {phase.title[language]}
                    </h4>
                    <ul className="space-y-2">
                      {phase.tasks[language].map((task, i) => (
                        <li key={i} className="flex gap-2 text-sm text-charcoal/70">
                          <span className="text-teal">•</span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
