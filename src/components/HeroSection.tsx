import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface HeroSectionProps {
  language: "en" | "fil";
}

export default function HeroSection({ language }: HeroSectionProps) {
  const [nodes, setNodes] = useState<Array<{ x: number; y: number; connections: number[] }>>([]);

  useEffect(() => {
    // Generate neural network nodes
    const generatedNodes = Array.from({ length: 30 }, (_, i) => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      connections: Array.from({ length: Math.floor(Math.random() * 3) + 1 }, () =>
        Math.floor(Math.random() * 30)
      ),
    }));
    setNodes(generatedNodes);
  }, []);

  const content = {
    en: {
      title: "The AI Revolution",
      subtitle: "Understanding Artificial Intelligence's Impact on Filipino Society",
      cta: "Begin Journey",
    },
    fil: {
      title: "Ang Rebolusyon ng AI",
      subtitle: "Pag-unawa sa Epekto ng Artificial Intelligence sa Lipunang Pilipino",
      cta: "Magsimula ng Paglalakbay",
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden paper-texture">
      {/* Neural Network Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {nodes.map((node, i) =>
            node.connections.map((targetIdx) => {
              const target = nodes[targetIdx];
              if (!target) return null;
              return (
                <motion.line
                  key={`${i}-${targetIdx}`}
                  x1={node.x}
                  y1={node.y}
                  x2={target.x}
                  y2={target.y}
                  stroke="#2C5F5D"
                  strokeWidth="0.1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.3 }}
                  transition={{ duration: 2, delay: i * 0.05 }}
                />
              );
            })
          )}
          {nodes.map((node, i) => (
            <motion.circle
              key={i}
              cx={node.x}
              cy={node.y}
              r="0.5"
              fill="#D4735E"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: i * 0.03 }}
            />
          ))}
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 text-center">
        <motion.h1
          className="font-display font-black text-7xl md:text-9xl mb-8 text-charcoal leading-[0.9]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {content[language].title}
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed"
          style={{ lineHeight: language === "fil" ? 1.7 : 1.6 }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {content[language].subtitle}
        </motion.p>

        <motion.button
          className="bg-terracotta text-cream px-12 py-4 text-lg font-semibold rounded-full hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          onClick={() => {
            document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          {content[language].cta}
        </motion.button>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 1 }, y: { repeat: Infinity, duration: 2 } }}
      >
        <div className="w-6 h-10 border-2 border-charcoal rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-charcoal rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
