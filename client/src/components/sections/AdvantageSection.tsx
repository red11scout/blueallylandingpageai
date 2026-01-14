/**
 * Advantage Section
 * 
 * BlueAlly Brand Guidelines:
 * - Navy Dark/Black backgrounds in dark mode
 * - White/Light backgrounds in light mode
 * - Bright Blue (#02a2fd) for primary highlights
 * - Green (#36bf78) for success indicators
 * - DM Sans typography
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Lightbulb, 
  Wrench, 
  Zap,
  Shield,
  Clock,
  Users
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const advantages = [
  {
    icon: Lightbulb,
    title: "Strategy + Execution",
    description: "We design the strategy in the boardroom and deploy the infrastructure in the data center.",
  },
  {
    icon: Shield,
    title: "Single-Point Accountability",
    description: "One partner, one contract, one throat to choke. No finger-pointing between vendors.",
  },
  {
    icon: Clock,
    title: "40% Faster Deployment",
    description: "Streamlined procurement and pre-integrated components accelerate your time-to-value.",
  },
  {
    icon: Users,
    title: "Enterprise Expertise",
    description: "ISO 42001 certified. SOC 1 & 2 compliant. Trusted by Fortune 500 companies.",
  },
];

export default function AdvantageSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className={`py-16 sm:py-24 md:py-32 relative overflow-hidden theme-transition ${
      isDark 
        ? "bg-gradient-to-b from-[#040822] via-[#040822] to-[#001278]/30" 
        : "bg-gradient-to-b from-white via-white to-[#cde5f1]/20"
    }`}>
      <div className="container relative z-10 px-4 sm:px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-16"
        >
          <span className={`text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4 block ${
            isDark ? "text-[#02a2fd]" : "text-[#001278]"
          }`}>
            The BlueAlly Advantage
          </span>
          <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 ${
            isDark ? "text-white" : "text-[#040822]"
          }`}>
            The <span className="text-[#02a2fd]">Single-Vendor</span> Edge
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed px-2 ${
            isDark ? "text-white/70" : "text-[#040822]/70"
          }`}>
            Why juggle a dozen vendors? BlueAlly is the only partner who can both design the strategy 
            and deploy the infrastructure—under one roof.
          </p>
        </motion.div>

        {/* Bridge Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mb-10 sm:mb-16 rounded-xl sm:rounded-2xl overflow-hidden ${
            isDark ? "" : "shadow-lg"
          }`}
        >
          <img
            src="/images/partnership-bridge.png"
            alt="BlueAlly bridges strategy and execution"
            className="w-full h-auto"
          />
        </motion.div>

        {/* Competitive Positioning */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-16"
        >
          {/* Positioning Chart */}
          <div className={`p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border ${
            isDark 
              ? "bg-white/5 border-white/10" 
              : "bg-white border-gray-200 shadow-sm"
          }`}>
            <h3 className={`text-lg sm:text-xl font-bold mb-4 sm:mb-6 ${
              isDark ? "text-white" : "text-[#040822]"
            }`}>
              Market Positioning
            </h3>
            <div className="relative aspect-square max-w-sm mx-auto">
              {/* Axes */}
              <div className={`absolute left-0 top-0 bottom-0 w-px ${isDark ? "bg-white/20" : "bg-gray-300"}`} />
              <div className={`absolute left-0 right-0 bottom-0 h-px ${isDark ? "bg-white/20" : "bg-gray-300"}`} />
              
              {/* Labels */}
              <div className={`absolute -left-2 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] sm:text-xs whitespace-nowrap ${
                isDark ? "text-white/50" : "text-[#040822]/50"
              }`}>
                Strategic Value ↑
              </div>
              <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-5 sm:translate-y-6 text-[10px] sm:text-xs ${
                isDark ? "text-white/50" : "text-[#040822]/50"
              }`}>
                Execution Capability →
              </div>

              {/* Quadrants */}
              <div className="absolute inset-3 sm:inset-4 grid grid-cols-2 grid-rows-2 gap-1.5 sm:gap-2">
                <div className={`rounded-lg flex items-center justify-center p-2 sm:p-4 ${
                  isDark ? "bg-white/5" : "bg-gray-100"
                }`}>
                  <div className="text-center">
                    <Lightbulb className={`w-4 h-4 sm:w-6 sm:h-6 mx-auto mb-1 sm:mb-2 ${
                      isDark ? "text-white/50" : "text-[#040822]/50"
                    }`} />
                    <span className={`text-[10px] sm:text-xs ${isDark ? "text-white/60" : "text-[#040822]/60"}`}>Global SIs</span>
                    <div className={`text-[8px] sm:text-xs ${isDark ? "text-white/40" : "text-[#040822]/40"}`}>"Thinkers"</div>
                  </div>
                </div>
                <div className="bg-[#02a2fd]/20 rounded-lg flex items-center justify-center p-2 sm:p-4 border-2 border-[#02a2fd] shadow-lg shadow-[#02a2fd]/20">
                  <div className="text-center">
                    <Zap className="w-5 h-5 sm:w-8 sm:h-8 text-[#02a2fd] mx-auto mb-1 sm:mb-2" />
                    <span className="text-xs sm:text-sm font-bold text-[#02a2fd]">BlueAlly</span>
                    <div className="text-[10px] sm:text-xs text-[#02a2fd]/80">"The Bridge"</div>
                  </div>
                </div>
                <div className={`rounded-lg flex items-center justify-center p-2 sm:p-4 ${
                  isDark ? "bg-white/[0.02]" : "bg-gray-50"
                }`}>
                  <div className="text-center">
                    <span className={`text-[10px] sm:text-xs ${isDark ? "text-white/40" : "text-[#040822]/40"}`}>Niche Boutiques</span>
                  </div>
                </div>
                <div className={`rounded-lg flex items-center justify-center p-2 sm:p-4 ${
                  isDark ? "bg-white/5" : "bg-gray-100"
                }`}>
                  <div className="text-center">
                    <Wrench className={`w-4 h-4 sm:w-6 sm:h-6 mx-auto mb-1 sm:mb-2 ${
                      isDark ? "text-white/50" : "text-[#040822]/50"
                    }`} />
                    <span className={`text-[10px] sm:text-xs ${isDark ? "text-white/60" : "text-[#040822]/60"}`}>Large VARs</span>
                    <div className={`text-[8px] sm:text-xs ${isDark ? "text-white/40" : "text-[#040822]/40"}`}>"Doers"</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Advantages List */}
          <div className="space-y-3 sm:space-y-4">
            {advantages.map((advantage, index) => (
              <motion.div
                key={advantage.title}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className={`p-4 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 hover:scale-[1.02] ${
                  isDark 
                    ? "bg-white/5 border-white/10 hover:border-[#02a2fd]/30" 
                    : "bg-white border-gray-200 shadow-sm hover:shadow-md hover:border-[#02a2fd]/30"
                }`}
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-[#02a2fd]/10 flex-shrink-0">
                    <advantage.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#02a2fd]" />
                  </div>
                  <div>
                    <h4 className={`font-bold mb-0.5 sm:mb-1 text-sm sm:text-base ${
                      isDark ? "text-white" : "text-[#040822]"
                    }`}>
                      {advantage.title}
                    </h4>
                    <p className={`text-xs sm:text-sm ${
                      isDark ? "text-white/60" : "text-[#040822]/60"
                    }`}>
                      {advantage.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center px-4"
        >
          <blockquote className={`text-lg sm:text-xl md:text-2xl font-medium max-w-3xl mx-auto italic ${
            isDark ? "text-white" : "text-[#040822]"
          }`}>
            "We are the only partner who can <span className="text-[#02a2fd]">design the strategy</span> in 
            the boardroom and <span className="text-[#36bf78]">deploy the infrastructure</span> in the data center."
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
