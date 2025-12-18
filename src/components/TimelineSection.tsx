import { motion } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

interface TimelineNode {
  year: string;
  title: { en: string; fil: string };
  description: { en: string; fil: string };
  image: string;
}

interface TimelineSectionProps {
  language: "en" | "fil";
}

const timelineData: TimelineNode[] = [
  {
    year: "1950",
    title: { en: "Birth of AI", fil: "Kapanganakan ng AI" },
    description: {
      en: "Alan Turing proposes the Turing Test, laying the foundation for artificial intelligence research.",
      fil: "Iminungkahi ni Alan Turing ang Turing Test, na naglatag ng pundasyon para sa pananaliksik sa artificial intelligence.",
    },
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
  },
  {
    year: "1956",
    title: { en: "Dartmouth Conference", fil: "Kumperensya sa Dartmouth" },
    description: {
      en: "The term 'Artificial Intelligence' is coined at the Dartmouth Conference, marking the official birth of AI as a field.",
      fil: "Ang terminong 'Artificial Intelligence' ay nalikha sa Kumperensya sa Dartmouth, na nagtanda ng opisyal na kapanganakan ng AI bilang isang larangan.",
    },
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
  },
  {
    year: "1997",
    title: { en: "Deep Blue Wins", fil: "Panalo ni Deep Blue" },
    description: {
      en: "IBM's Deep Blue defeats world chess champion Garry Kasparov, demonstrating AI's strategic capabilities.",
      fil: "Tinalo ng Deep Blue ng IBM ang kampeon sa chess na si Garry Kasparov, na nagpakita ng estratehikong kakayahan ng AI.",
    },
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
  },
  {
    year: "2011",
    title: { en: "Watson on Jeopardy", fil: "Si Watson sa Jeopardy" },
    description: {
      en: "IBM Watson wins Jeopardy!, showcasing natural language processing and knowledge retrieval capabilities.",
      fil: "Nanalo si IBM Watson sa Jeopardy!, na nagpakita ng kakayahan sa natural language processing at pagkuha ng kaalaman.",
    },
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  },
  {
    year: "2016",
    title: { en: "AlphaGo Victory", fil: "Tagumpay ni AlphaGo" },
    description: {
      en: "DeepMind's AlphaGo defeats world Go champion Lee Sedol, a milestone in deep learning and reinforcement learning.",
      fil: "Tinalo ng AlphaGo ng DeepMind ang kampeon sa Go na si Lee Sedol, isang mahalagang yugto sa deep learning at reinforcement learning.",
    },
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
  },
  {
    year: "2022",
    title: { en: "ChatGPT Launch", fil: "Paglunsad ng ChatGPT" },
    description: {
      en: "OpenAI releases ChatGPT, bringing conversational AI to mainstream audiences and sparking global discussions.",
      fil: "Inilabas ng OpenAI ang ChatGPT, na nagdala ng conversational AI sa mainstream na madla at nag-udyok ng pandaigdigang talakayan.",
    },
    image: "https://images.unsplash.com/photo-1677756119517-756a188d2d94?w=800&q=80",
  },
];

export default function TimelineSection({ language }: TimelineSectionProps) {
  const [selectedNode, setSelectedNode] = useState<number | null>(null);

  const content = {
    en: {
      title: "The Journey of AI",
      subtitle: "From theoretical concepts to transformative technology",
    },
    fil: {
      title: "Ang Paglalakbay ng AI",
      subtitle: "Mula sa teoretikal na konsepto hanggang sa transformative na teknolohiya",
    },
  };

  return (
    <section id="timeline" className="min-h-screen py-32 px-8 grid-pattern">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="font-display font-black text-6xl md:text-7xl mb-6 text-charcoal">
            {content[language].title}
          </h2>
          <p className="text-xl text-charcoal/70" style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}>
            {content[language].subtitle}
          </p>
        </motion.div>

        {/* Horizontal Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-charcoal/20" />

          {/* Timeline Nodes */}
          <div className="flex justify-between items-center relative">
            {timelineData.map((node, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center cursor-pointer group"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setSelectedNode(index)}
              >
                {/* Node Circle */}
                <div className="relative mb-4">
                  <motion.div
                    className="w-16 h-16 rounded-full bg-teal flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow"
                    whileHover={{ scale: 1.1 }}
                    animate={selectedNode === index ? { scale: 1.1 } : {}}
                  >
                    <span className="font-mono text-cream font-semibold text-sm">{node.year}</span>
                  </motion.div>
                  {selectedNode === index && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-teal"
                      initial={{ scale: 1, opacity: 0.5 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </div>

                {/* Node Label */}
                <p className="font-mono text-xs text-center max-w-[120px] text-charcoal/60 group-hover:text-charcoal transition-colors">
                  {node.title[language]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Expanded Node Detail */}
        {selectedNode !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-charcoal/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedNode(null)}
          >
            <motion.div
              className="bg-cream rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden"
              initial={{ scale: 0.9, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={timelineData[selectedNode].image}
                  alt={timelineData[selectedNode].title[language]}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedNode(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-cream rounded-full flex items-center justify-center shadow-lg hover:bg-charcoal/10 transition-colors"
                >
                  <X className="w-5 h-5 text-charcoal" />
                </button>
              </div>

              <div className="p-8">
                <div className="font-mono text-sm text-terracotta mb-2">
                  {timelineData[selectedNode].year}
                </div>
                <h3 className="font-display font-bold text-4xl mb-4 text-charcoal">
                  {timelineData[selectedNode].title[language]}
                </h3>
                <p
                  className="text-lg leading-relaxed text-charcoal/80"
                  style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}
                >
                  {timelineData[selectedNode].description[language]}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
