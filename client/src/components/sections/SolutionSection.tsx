/**
 * Solution Section
 * 
 * BlueAlly Brand Guidelines:
 * - Navy Dark/Black backgrounds in dark mode
 * - White/Light backgrounds in light mode
 * - Bright Blue (#02a2fd) for primary highlights
 * - Green (#36bf78) for success/solution indicators
 * - DM Sans typography
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  CheckCircle2, 
  Target, 
  Users, 
  Map, 
  Rocket, 
  Handshake,
  ArrowRight
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const solutions = [
  {
    pitfall: "No Clear ROI",
    solution: "Validated ROI",
    description: "Every use case is mapped to specific financial KPIs before development begins.",
    icon: Target,
  },
  {
    pitfall: "Lack of Sponsorship",
    solution: "Executive Alignment",
    description: "We engage C-suite stakeholders from day one, ensuring organizational buy-in.",
    icon: Users,
  },
  {
    pitfall: "Too Many Use Cases",
    solution: "Prioritized Focus",
    description: "Our 'Focus on Three' methodology selects only the highest-impact initiatives.",
    icon: Map,
  },
  {
    pitfall: "Pilot Purgatory",
    solution: "Execution Roadmap",
    description: "A detailed, timeline-driven plan that takes you from pilot to production.",
    icon: Rocket,
  },
  {
    pitfall: "Going Solo",
    solution: "Trusted Partnership",
    description: "Single-vendor accountability from strategy through deployment and beyond.",
    icon: Handshake,
  },
];

export default function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section 
      id="solution" 
      className={`py-16 sm:py-24 md:py-32 relative overflow-hidden theme-transition ${
        isDark 
          ? "bg-gradient-to-b from-[#001278]/20 via-[#040822] to-[#040822]" 
          : "bg-gradient-to-b from-[#cde5f1]/20 via-white to-white"
      }`}
    >
      <div className="container relative z-10 px-4 sm:px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-16"
        >
          <span className={`text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4 block ${
            isDark ? "text-[#36bf78]" : "text-[#001278]"
          }`}>
            The BlueAlly Difference
          </span>
          <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 ${
            isDark ? "text-white" : "text-[#040822]"
          }`}>
            We Don't Sell AI Tools.
            <br />
            <span className="text-[#36bf78]">We Sell the Roadmap.</span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed px-2 ${
            isDark ? "text-white/70" : "text-[#040822]/70"
          }`}>
            Transforming abstract possibilities into execution-ready strategy. 
            Our AI Use Case Workshop addresses every pitfall before you write a single line of code.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-16">
          {solutions.map((item, index) => (
            <motion.div
              key={item.solution}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
                isDark 
                  ? "bg-white/5 border-white/10 hover:border-[#36bf78]/30" 
                  : "bg-white border-gray-200 shadow-sm hover:shadow-md hover:border-[#36bf78]/30"
              } ${index === 4 ? 'sm:col-span-2 lg:col-span-1 lg:col-start-2' : ''}`}
            >
              {/* Pitfall to Solution */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4 text-xs sm:text-sm">
                <span className="text-red-500/70 line-through">{item.pitfall}</span>
                <ArrowRight className={`w-3 h-3 sm:w-4 sm:h-4 ${isDark ? "text-white/40" : "text-[#040822]/40"}`} />
                <span className="text-[#36bf78] font-semibold">{item.solution}</span>
              </div>

              {/* Icon */}
              <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-[#36bf78]/10 inline-flex mb-3 sm:mb-4">
                <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#36bf78]" />
              </div>

              {/* Content */}
              <h3 className={`text-lg sm:text-xl font-bold mb-2 sm:mb-3 ${
                isDark ? "text-white" : "text-[#040822]"
              }`}>
                {item.solution}
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${
                isDark ? "text-white/60" : "text-[#040822]/60"
              }`}>
                {item.description}
              </p>

              {/* Check indicator */}
              <div className={`mt-3 sm:mt-4 pt-3 sm:pt-4 border-t flex items-center gap-2 ${
                isDark ? "border-white/10" : "border-gray-200"
              }`}>
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#36bf78]" />
                <span className="text-[10px] sm:text-xs text-[#36bf78] font-medium">Solved by BlueAlly</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Central Value Prop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={`relative rounded-xl sm:rounded-2xl overflow-hidden p-6 sm:p-8 md:p-12 text-center ${
            isDark 
              ? "bg-white/5 backdrop-blur-sm border border-white/10" 
              : "bg-gradient-to-r from-[#001278]/5 via-[#02a2fd]/5 to-[#001278]/5 border border-[#001278]/10"
          }`}
        >
          <div className="relative z-10">
            <h3 className={`text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 ${
              isDark ? "text-white" : "text-[#040822]"
            }`}>
              Define the Strategy. Validate the ROI. Build the Roadmap.
            </h3>
            <p className={`text-sm sm:text-lg max-w-2xl mx-auto ${
              isDark ? "text-white/70" : "text-[#040822]/70"
            }`}>
              Our proprietary <span className="text-[#02a2fd] font-semibold">AI Use Case Workshop</span> is 
              the first step to transforming your AI ambitions into measurable business outcomes.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
