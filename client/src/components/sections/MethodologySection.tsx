/**
 * Methodology Section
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
import { useRef, useState } from "react";
import { 
  GraduationCap, 
  Search, 
  PenTool, 
  ClipboardCheck, 
  ShoppingCart, 
  Code, 
  Rocket,
  ChevronRight
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const steps = [
  {
    week: "Week 1",
    title: "AI Education Session",
    description: "Comprehensive briefing on AI trends, build patterns, platforms, and governance structures. We establish the success metrics framework.",
    icon: GraduationCap,
    deliverables: ["AI Strategy Brief", "Success Metrics Framework"],
  },
  {
    week: "Weeks 2-4",
    title: "Use Case Discovery & Prioritization",
    description: "Collaborative workshop for discovery, ranking, and ROI exercise. We identify and validate the highest-impact opportunities.",
    icon: Search,
    deliverables: ["Prioritized Use Case Portfolio", "Business Value Map"],
  },
  {
    week: "Weeks 5-6",
    title: "Design & Scope AI Applications",
    description: "Solution architecture design and integration pattern selection. We define exactly what will be built and how.",
    icon: PenTool,
    deliverables: ["Technical Architecture", "Development Scope Statement"],
  },
  {
    week: "Weeks 7-8",
    title: "Technology & Data Assessment",
    description: "Data quality audit, security posture analysis, and infrastructure readiness evaluation.",
    icon: ClipboardCheck,
    deliverables: ["Readiness Report", "Skills Development Plan"],
  },
  {
    week: "Weeks 9-10",
    title: "Technology Procurement",
    description: "Vendor selection, platform licensing, SLA establishment, and implementation timeline finalization.",
    icon: ShoppingCart,
    deliverables: ["Vendor Contracts", "Implementation Timeline"],
  },
  {
    week: "Weeks 11-16",
    title: "Application Development",
    description: "Agile pilot development with iterative testing, integration development, and user acceptance testing.",
    icon: Code,
    deliverables: ["Working Pilot Application", "Integration Documentation"],
  },
  {
    week: "Weeks 17-20",
    title: "Delivery & Optimization",
    description: "Production deployment, user training, change management, and performance baseline establishment.",
    icon: Rocket,
    deliverables: ["Production Deployment", "ROI Measurement Report"],
  },
];

export default function MethodologySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeStep, setActiveStep] = useState(0);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section 
      id="methodology" 
      className={`py-16 sm:py-24 md:py-32 relative overflow-hidden theme-transition ${
        isDark 
          ? "bg-gradient-to-br from-[#040822] via-[#001278]/30 to-[#040822]" 
          : "bg-gradient-to-br from-white via-[#cde5f1]/20 to-white"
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
            isDark ? "text-[#02a2fd]" : "text-[#001278]"
          }`}>
            Our Proven Process
          </span>
          <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 ${
            isDark ? "text-white" : "text-[#040822]"
          }`}>
            From Idea to Impact in <span className="text-[#02a2fd]">20 Weeks</span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed px-2 ${
            isDark ? "text-white/70" : "text-[#040822]/70"
          }`}>
            Our battle-tested 7-step framework eliminates uncertainty and delivers measurable results. 
            We guide you through every stage of your AI transformation.
          </p>
        </motion.div>

        {/* Methodology Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`mb-10 sm:mb-16 rounded-xl sm:rounded-2xl overflow-hidden ${
            isDark ? "" : "shadow-lg"
          }`}
        >
          <img
            src="/images/methodology-steps.png"
            alt="7-step methodology visualization"
            className="w-full h-auto"
          />
        </motion.div>

        {/* Interactive Timeline */}
        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Steps List */}
          <div className="lg:col-span-5">
            <div className="space-y-1 sm:space-y-2">
              {steps.map((step, index) => (
                <motion.button
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-3 sm:p-4 rounded-lg sm:rounded-xl transition-all duration-300 ${
                    activeStep === index
                      ? isDark 
                        ? 'bg-[#02a2fd]/10 border border-[#02a2fd]/30' 
                        : 'bg-[#02a2fd]/10 border border-[#02a2fd]/30'
                      : isDark
                        ? 'hover:bg-white/5 border border-transparent'
                        : 'hover:bg-gray-100 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className={`p-1.5 sm:p-2 rounded-lg transition-colors ${
                      activeStep === index 
                        ? 'bg-[#02a2fd]/20' 
                        : isDark ? 'bg-white/10' : 'bg-gray-100'
                    }`}>
                      <step.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        activeStep === index 
                          ? 'text-[#02a2fd]' 
                          : isDark ? 'text-white/60' : 'text-[#040822]/60'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] sm:text-xs font-mono ${
                          isDark ? "text-white/50" : "text-[#040822]/50"
                        }`}>
                          {step.week}
                        </span>
                      </div>
                      <h4 className={`text-sm sm:text-base font-semibold truncate ${
                        activeStep === index 
                          ? isDark ? 'text-white' : 'text-[#040822]'
                          : isDark ? 'text-white/70' : 'text-[#040822]/70'
                      }`}>
                        {step.title}
                      </h4>
                    </div>
                    <ChevronRight className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform flex-shrink-0 ${
                      activeStep === index 
                        ? 'text-[#02a2fd] rotate-90' 
                        : isDark ? 'text-white/40' : 'text-[#040822]/40'
                    }`} />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Step Detail */}
          <div className="lg:col-span-7">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl h-full border ${
                isDark 
                  ? "bg-white/5 border-white/10" 
                  : "bg-white border-gray-200 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-[#02a2fd]/20">
                  {(() => {
                    const Icon = steps[activeStep].icon;
                    return <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#02a2fd]" />;
                  })()}
                </div>
                <div>
                  <span className="text-xs sm:text-sm font-mono text-[#02a2fd]">
                    {steps[activeStep].week}
                  </span>
                  <h3 className={`text-lg sm:text-xl md:text-2xl font-bold ${
                    isDark ? "text-white" : "text-[#040822]"
                  }`}>
                    {steps[activeStep].title}
                  </h3>
                </div>
              </div>

              <p className={`text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 ${
                isDark ? "text-white/70" : "text-[#040822]/70"
              }`}>
                {steps[activeStep].description}
              </p>

              <div>
                <h4 className={`text-xs sm:text-sm font-semibold mb-2 sm:mb-3 uppercase tracking-wider ${
                  isDark ? "text-white" : "text-[#040822]"
                }`}>
                  Key Deliverables
                </h4>
                <ul className="space-y-1.5 sm:space-y-2">
                  {steps[activeStep].deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex items-center gap-2 sm:gap-3">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#36bf78]" />
                      <span className={`text-sm sm:text-base ${
                        isDark ? "text-white" : "text-[#040822]"
                      }`}>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 sm:mt-16 grid grid-cols-3 gap-3 sm:gap-6"
        >
          <div className={`text-center p-4 sm:p-6 rounded-xl border ${
            isDark 
              ? "bg-white/5 border-white/10" 
              : "bg-white border-gray-200 shadow-sm"
          }`}>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#36bf78] mb-1 sm:mb-2">40%</div>
            <div className={`text-[10px] sm:text-sm ${isDark ? "text-white/60" : "text-[#040822]/60"}`}>Faster Deployment</div>
          </div>
          <div className={`text-center p-4 sm:p-6 rounded-xl border ${
            isDark 
              ? "bg-white/5 border-white/10" 
              : "bg-white border-gray-200 shadow-sm"
          }`}>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#36bf78] mb-1 sm:mb-2">35%</div>
            <div className={`text-[10px] sm:text-sm ${isDark ? "text-white/60" : "text-[#040822]/60"}`}>Fewer Critical Issues</div>
          </div>
          <div className={`text-center p-4 sm:p-6 rounded-xl border ${
            isDark 
              ? "bg-white/5 border-white/10" 
              : "bg-white border-gray-200 shadow-sm"
          }`}>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#36bf78] mb-1 sm:mb-2">2.6x</div>
            <div className={`text-[10px] sm:text-sm ${isDark ? "text-white/60" : "text-[#040822]/60"}`}>More Likely to Succeed</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
