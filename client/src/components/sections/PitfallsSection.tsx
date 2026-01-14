/**
 * Pitfalls Section
 * 
 * BlueAlly Brand Guidelines:
 * - Navy Dark/Black backgrounds in dark mode
 * - White/Light backgrounds in light mode
 * - Red for warning/failure indicators
 * - DM Sans typography
 * - Fully responsive
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  DollarSign, 
  Users, 
  Layers, 
  Clock, 
  UserX,
  XCircle
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const pitfalls = [
  {
    icon: DollarSign,
    number: "01",
    title: "No Clear ROI",
    description: "Projects without validated financial models lead to funding cuts when value isn't proven. Lagging companies pursue 2x more projects with no measurable outcomes.",
    stat: "70-100%",
    statLabel: "Annual maintenance costs vs. initial investment",
  },
  {
    icon: Users,
    number: "02",
    title: "Lack of Executive Sponsorship",
    description: "Without C-suite alignment, AI remains an isolated IT experiment rather than a business strategy. 80% of effort gets wasted on data wrangling.",
    stat: "200%",
    statLabel: "Less likely to reach production",
  },
  {
    icon: Layers,
    number: "03",
    title: "Too Many Use Cases",
    description: "Spreading resources thin across dozens of pilots results in superficial implementations. Lack of focus kills momentum and guarantees failure.",
    stat: "6+",
    statLabel: "Use cases tested for 9-12 months with no deployment",
  },
  {
    icon: Clock,
    number: "04",
    title: "Pilot Purgatory",
    description: "Generic tools fail to integrate with enterprise workflows and data systems. Only 26% of pilots ever scale to production deployment.",
    stat: "74%",
    statLabel: "Show NO tangible value",
  },
  {
    icon: UserX,
    number: "05",
    title: "Going It Alone",
    description: "Building without external partners doubles the failure rate due to lack of expertise. Internal builds fail 67% of the time.",
    stat: "67%",
    statLabel: "Internal build failure rate",
  },
];

export default function PitfallsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-16 sm:py-24 md:py-32 relative overflow-hidden theme-transition ${
      isDark 
        ? "bg-[#001278]/20" 
        : "bg-gray-50"
    }`}>
      {/* Background pattern */}
      <div className={`absolute inset-0 ${isDark ? "opacity-5" : "opacity-[0.02]"}`}>
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>
      
      <div className="container relative z-10 px-4 sm:px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-16"
        >
          <span className="text-xs sm:text-sm font-semibold text-red-500 uppercase tracking-wider mb-3 sm:mb-4 block">
            The 5 Deadly Pitfalls
          </span>
          <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 ${
            isDark ? "text-white" : "text-[#040822]"
          }`}>
            Why AI Initiatives <span className="text-red-500">Fail</span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed px-2 ${
            isDark ? "text-white/70" : "text-[#040822]/70"
          }`}>
            Research from MIT, McKinsey, and BCG reveals a pattern. Failure isn't random—it's predictable. 
            Are you making these mistakes?
          </p>
        </motion.div>

        {/* Pitfalls Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {pitfalls.map((pitfall, index) => (
            <motion.div
              key={pitfall.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
                isDark 
                  ? "bg-white/5 border-white/10 hover:border-red-500/30" 
                  : "bg-white border-gray-200 shadow-sm hover:shadow-md hover:border-red-500/30"
              } ${index === 4 ? 'sm:col-span-2 lg:col-span-1 lg:col-start-2' : ''}`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-red-500/10">
                    <pitfall.icon className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                  </div>
                  <span className={`text-xs font-mono ${
                    isDark ? "text-white/50" : "text-[#040822]/50"
                  }`}>
                    {pitfall.number}
                  </span>
                </div>
                <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500/40" />
              </div>

              {/* Content */}
              <h3 className={`text-lg sm:text-xl font-bold mb-2 sm:mb-3 ${
                isDark ? "text-white" : "text-[#040822]"
              }`}>
                {pitfall.title}
              </h3>
              <p className={`text-xs sm:text-sm mb-3 sm:mb-4 leading-relaxed ${
                isDark ? "text-white/60" : "text-[#040822]/60"
              }`}>
                {pitfall.description}
              </p>

              {/* Stat */}
              <div className={`pt-3 sm:pt-4 border-t ${
                isDark ? "border-white/10" : "border-gray-200"
              }`}>
                <div className="text-xl sm:text-2xl font-bold text-red-500 mb-0.5 sm:mb-1">
                  {pitfall.stat}
                </div>
                <div className={`text-[10px] sm:text-xs ${
                  isDark ? "text-white/50" : "text-[#040822]/50"
                }`}>
                  {pitfall.statLabel}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-10 sm:mt-16 px-4"
        >
          <p className={`text-lg sm:text-xl md:text-2xl font-medium max-w-2xl mx-auto ${
            isDark ? "text-white" : "text-[#040822]"
          }`}>
            The result? <span className="text-red-500">Missed opportunities</span>, wasted budgets, 
            and lost C-suite confidence in AI's ability to deliver.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
