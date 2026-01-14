/**
 * Crisis Section
 * 
 * BlueAlly Brand Guidelines:
 * - Navy Dark/Black backgrounds in dark mode
 * - White/Light backgrounds in light mode
 * - Bright Blue (#02a2fd) for primary highlights
 * - Green (#36bf78) for positive metrics
 * - DM Sans typography
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Database, AlertTriangle } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const stats = [
  {
    icon: TrendingUp,
    value: "$1.5T",
    label: "Corporate AI Investment",
    description: "The market is exploding. Companies are betting big on AI transformation.",
    colorClass: "text-[#02a2fd]",
    bgClass: "bg-[#02a2fd]/10",
  },
  {
    icon: Database,
    value: "80%",
    label: "Unstructured Data",
    description: "Of corporate data is locked in documents, emails, and images—untapped.",
    colorClass: "text-[#36bf78]",
    bgClass: "bg-[#36bf78]/10",
  },
  {
    icon: AlertTriangle,
    value: "95%",
    label: "Failure Rate",
    description: "Of GenAI pilots stall before production, showing no tangible value.",
    colorClass: "text-red-500",
    bgClass: "bg-red-500/10",
  },
];

function AnimatedCounter({ value, inView }: { value: string; inView: boolean }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, type: "spring" }}
    >
      {value}
    </motion.span>
  );
}

export default function CrisisSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section 
      id="crisis" 
      className={`py-16 sm:py-24 md:py-32 relative overflow-hidden theme-transition ${
        isDark 
          ? "bg-gradient-to-b from-[#040822] via-[#040822] to-[#001278]/30" 
          : "bg-gradient-to-b from-white via-gray-50 to-[#cde5f1]/20"
      }`}
    >
      <div className="container relative z-10 px-4 sm:px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className={`text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4 block ${
            isDark ? "text-[#02a2fd]" : "text-[#001278]"
          }`}>
            The Challenge
          </span>
          <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 ${
            isDark ? "text-white" : "text-[#040822]"
          }`}>
            The AI Opportunity is Here.
            <br />
            <span className="text-red-500">So is the 95% Failure Rate.</span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed px-2 ${
            isDark ? "text-white/70" : "text-[#040822]/70"
          }`}>
            The market is pouring trillions into AI, but the vast majority of initiatives 
            are stuck in "pilot purgatory," failing to scale or deliver tangible ROI.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-12 sm:mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
                isDark 
                  ? "bg-white/5 border-white/10 hover:border-white/20" 
                  : "bg-white border-gray-200 shadow-sm hover:shadow-md"
              }`}
            >
              <div className={`inline-flex p-2.5 sm:p-3 rounded-lg sm:rounded-xl mb-3 sm:mb-4 ${stat.bgClass}`}>
                <stat.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.colorClass}`} />
              </div>
              <div className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-1 sm:mb-2 ${stat.colorClass}`}>
                <AnimatedCounter value={stat.value} inView={isInView} />
              </div>
              <div className={`text-base sm:text-lg font-semibold mb-1 sm:mb-2 ${
                isDark ? "text-white" : "text-[#040822]"
              }`}>
                {stat.label}
              </div>
              <p className={`text-xs sm:text-sm ${
                isDark ? "text-white/60" : "text-[#040822]/60"
              }`}>
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Data Transformation Visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={`relative rounded-xl sm:rounded-2xl overflow-hidden ${
            isDark ? "" : "shadow-lg"
          }`}
        >
          <img
            src="/images/data-transformation.png"
            alt="Transforming unstructured data into organized insights"
            className="w-full h-auto"
          />
          <div className={`absolute inset-0 ${
            isDark 
              ? "bg-gradient-to-t from-[#040822] via-transparent to-transparent" 
              : "bg-gradient-to-t from-white via-transparent to-transparent"
          }`} />
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 text-center">
            <p className={`text-sm sm:text-lg md:text-xl font-medium max-w-2xl mx-auto ${
              isDark ? "text-white" : "text-[#040822]"
            }`}>
              <span className="text-[#02a2fd]">RAG + Generative AI</span> finally unlocks this reservoir, 
              turning "dark data" into decision-making fuel.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
