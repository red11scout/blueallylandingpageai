/**
 * Success Stories Section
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
  Building2, 
  HardHat, 
  Quote,
  ChevronLeft,
  ChevronRight,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";

const stories = [
  {
    id: "healthcare",
    industry: "Healthcare Billing",
    icon: Building2,
    quote: "BlueAlly's workshop changed everything. We went from exploring AI possibilities to deploying production solutions that save us 8x compared to AWS.",
    author: "VP of Infrastructure",
    company: "Healthcare Technology Company",
    metrics: [
      { value: "$2.68M", label: "Cisco UCS Revenue" },
      { value: "8x", label: "Cost Savings vs. AWS" },
      { value: "83%", label: "Reduced Touchpoints" },
      { value: "32", label: "GPUs Deployed" },
    ],
    useCases: [
      "GenAI-powered billing automation",
      "Document processing pipeline",
      "Customer service AI assistant",
    ],
  },
  {
    id: "construction",
    industry: "Construction Firm",
    icon: HardHat,
    quote: "The workshop changed the conversation from 'Should we do AI?' to 'How fast can we implement these three use cases?' We eliminated the uncertainty and risk that typically stalls AI initiatives.",
    author: "AI Practice Leader",
    company: "National Construction Company",
    metrics: [
      { value: "$111.9M", label: "Validated Value" },
      { value: "5", label: "Use Cases Identified" },
      { value: "220", label: "Page Roadmap" },
      { value: "7 Figures", label: "Contract Value" },
    ],
    useCases: [
      "AI Roof Inspection ($45.2M ROI)",
      "Predictive Maintenance ($38.7M ROI)",
      "Automated Proposals ($28.0M ROI)",
    ],
  },
];

export default function SuccessStoriesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeStory, setActiveStory] = useState(0);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const nextStory = () => {
    setActiveStory((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setActiveStory((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const story = stories[activeStory];

  return (
    <section 
      id="success" 
      className={`py-16 sm:py-24 md:py-32 relative overflow-hidden theme-transition ${
        isDark 
          ? "bg-[#001278]/20" 
          : "bg-gray-50"
      }`}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/success-metrics.png"
          alt=""
          className={`w-full h-full object-cover ${isDark ? "opacity-15" : "opacity-5"}`}
        />
        <div className={`absolute inset-0 ${
          isDark 
            ? "bg-gradient-to-b from-[#040822] via-[#040822]/95 to-[#040822]" 
            : "bg-gradient-to-b from-gray-50 via-gray-50/95 to-gray-50"
        }`} />
      </div>
      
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
            Proven Results
          </span>
          <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 ${
            isDark ? "text-white" : "text-[#040822]"
          }`}>
            From Workshop to <span className="text-[#36bf78]">Millions in Value</span>
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed px-2 ${
            isDark ? "text-white/70" : "text-[#040822]/70"
          }`}>
            Our methodology changes the conversation from "Should we do AI?" to 
            "How fast can we implement our top use cases?"
          </p>
        </motion.div>

        {/* Story Card */}
        <motion.div
          key={story.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 items-stretch"
        >
          {/* Quote Side */}
          <div className={`p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border flex flex-col justify-between ${
            isDark 
              ? "bg-white/5 border-white/10" 
              : "bg-white border-gray-200 shadow-sm"
          }`}>
            <div>
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-[#36bf78]/20">
                  <story.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#36bf78]" />
                </div>
                <div>
                  <span className="text-xs sm:text-sm font-mono text-[#36bf78]">Success Story</span>
                  <h3 className={`text-lg sm:text-xl font-bold ${
                    isDark ? "text-white" : "text-[#040822]"
                  }`}>{story.industry}</h3>
                </div>
              </div>

              <div className="relative mb-6 sm:mb-8">
                <Quote className={`absolute -top-2 -left-2 w-6 h-6 sm:w-8 sm:h-8 ${
                  isDark ? "text-[#02a2fd]/20" : "text-[#001278]/20"
                }`} />
                <p className={`text-base sm:text-lg leading-relaxed pl-4 sm:pl-6 italic ${
                  isDark ? "text-white" : "text-[#040822]"
                }`}>
                  "{story.quote}"
                </p>
              </div>

              <div className="mb-6 sm:mb-8">
                <div className={`font-semibold ${isDark ? "text-white" : "text-[#040822]"}`}>{story.author}</div>
                <div className={`text-xs sm:text-sm ${isDark ? "text-white/60" : "text-[#040822]/60"}`}>{story.company}</div>
              </div>
            </div>

            {/* Use Cases */}
            <div className={`pt-4 sm:pt-6 border-t ${isDark ? "border-white/10" : "border-gray-200"}`}>
              <h4 className={`text-xs sm:text-sm font-semibold mb-2 sm:mb-3 uppercase tracking-wider ${
                isDark ? "text-white" : "text-[#040822]"
              }`}>
                Winning Use Cases
              </h4>
              <ul className="space-y-1.5 sm:space-y-2">
                {story.useCases.map((useCase) => (
                  <li key={useCase} className="flex items-center gap-2 sm:gap-3">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#36bf78] flex-shrink-0" />
                    <span className={`text-xs sm:text-sm ${isDark ? "text-white/70" : "text-[#040822]/70"}`}>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Metrics Side */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {story.metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl border text-center flex flex-col justify-center ${
                  isDark 
                    ? "bg-white/5 border-white/10" 
                    : "bg-white border-gray-200 shadow-sm"
                }`}
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#02a2fd] mb-1 sm:mb-2">
                  {metric.value}
                </div>
                <div className={`text-[10px] sm:text-sm ${isDark ? "text-white/60" : "text-[#040822]/60"}`}>
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
          <Button
            variant="outline"
            size="icon"
            onClick={prevStory}
            className={`rounded-full w-9 h-9 sm:w-10 sm:h-10 ${
              isDark 
                ? "border-white/20 hover:bg-white/10" 
                : "border-gray-300 hover:bg-gray-100"
            }`}
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
          
          <div className="flex gap-2">
            {stories.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStory(index)}
                className={`h-2 rounded-full transition-all ${
                  index === activeStory
                    ? 'bg-[#02a2fd] w-6'
                    : isDark 
                      ? 'bg-white/30 hover:bg-white/50 w-2' 
                      : 'bg-gray-300 hover:bg-gray-400 w-2'
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={nextStory}
            className={`rounded-full w-9 h-9 sm:w-10 sm:h-10 ${
              isDark 
                ? "border-white/20 hover:bg-white/10" 
                : "border-gray-300 hover:bg-gray-100"
            }`}
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
