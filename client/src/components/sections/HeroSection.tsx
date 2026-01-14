/**
 * Hero Section
 * 
 * BlueAlly Brand Guidelines:
 * - Navy Dark/Black backgrounds in dark mode
 * - White/Light backgrounds in light mode
 * - Bright Blue (#02a2fd) for accent/highlights
 * - DM Sans typography
 * - Fully responsive for mobile
 */

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function HeroSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className={`relative min-h-screen flex items-center justify-center overflow-hidden theme-transition ${
      isDark 
        ? "bg-gradient-to-br from-[#040822] via-[#001278] to-[#040822]" 
        : "bg-gradient-to-br from-white via-[#cde5f1]/30 to-white"
    }`}>
      {/* Background Image - Only in dark mode */}
      {isDark && (
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-constellation.png"
            alt=""
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#040822]/50 via-transparent to-[#040822]" />
        </div>
      )}

      {/* Light mode decorative elements */}
      {!isDark && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-[#02a2fd]/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-[#36bf78]/10 to-transparent rounded-full blur-3xl" />
        </div>
      )}

      {/* Animated particles overlay - Dark mode only */}
      {isDark && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-[#02a2fd]/40"
              initial={{
                x: Math.random() * 100 + "%",
                y: Math.random() * 100 + "%",
                opacity: 0,
              }}
              animate={{
                y: [null, "-20%"],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
      )}

      {/* Content */}
      <div className="container relative z-10 pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-6 sm:mb-8 ${
              isDark 
                ? "bg-white/10 backdrop-blur-sm border border-white/10" 
                : "bg-[#001278]/5 border border-[#001278]/10"
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isDark ? "text-[#02a2fd]" : "text-[#001278]"}`} />
            <span className={`text-xs sm:text-sm font-medium ${isDark ? "text-white/80" : "text-[#001278]/80"}`}>
              Enterprise AI Strategy & Implementation
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 sm:mb-6"
          >
            <span className={isDark ? "text-white" : "text-[#040822]"}>Stop Experimenting.</span>
            <br />
            <span className="text-[#02a2fd]">Start Winning</span>
            <span className={isDark ? "text-white" : "text-[#040822]"}> with AI.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className={`text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2 ${
              isDark ? "text-white/70" : "text-[#040822]/70"
            }`}
          >
            95% of GenAI pilots fail to deliver value. We provide the proven roadmap 
            to transform your unstructured data into a competitive advantage.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 sm:px-0"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection("#cta")}
              className="w-full sm:w-auto bg-[#02a2fd] hover:bg-[#02a2fd]/90 text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg shadow-lg shadow-[#02a2fd]/25 group"
            >
              Schedule Your AI Workshop
              <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("#crisis")}
              className={`w-full sm:w-auto font-medium px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg ${
                isDark 
                  ? "border-white/20 hover:bg-white/10 text-white" 
                  : "border-[#001278]/20 hover:bg-[#001278]/5 text-[#001278]"
              }`}
            >
              Learn Why AI Fails
            </Button>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto px-4 sm:px-0"
          >
            <div className={`text-center p-4 sm:p-6 rounded-xl ${
              isDark 
                ? "bg-white/5 backdrop-blur-sm border border-white/10" 
                : "bg-[#001278]/5 border border-[#001278]/10"
            }`}>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#02a2fd] mb-1 sm:mb-2">
                $1.5T
              </div>
              <div className={`text-xs sm:text-sm ${isDark ? "text-white/60" : "text-[#040822]/60"}`}>
                Global AI Investment
              </div>
            </div>
            <div className={`text-center p-4 sm:p-6 rounded-xl ${
              isDark 
                ? "bg-white/5 backdrop-blur-sm border border-white/10" 
                : "bg-[#001278]/5 border border-[#001278]/10"
            }`}>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-red-500 mb-1 sm:mb-2">
                95%
              </div>
              <div className={`text-xs sm:text-sm ${isDark ? "text-white/60" : "text-[#040822]/60"}`}>
                AI Initiatives Fail
              </div>
            </div>
            <div className={`text-center p-4 sm:p-6 rounded-xl ${
              isDark 
                ? "bg-white/5 backdrop-blur-sm border border-white/10" 
                : "bg-[#001278]/5 border border-[#001278]/10"
            }`}>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#36bf78] mb-1 sm:mb-2">
                80%
              </div>
              <div className={`text-xs sm:text-sm ${isDark ? "text-white/60" : "text-[#040822]/60"}`}>
                Data is Unstructured
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator - Hidden on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`w-6 h-10 rounded-full border-2 flex items-start justify-center p-2 ${
            isDark ? "border-white/30" : "border-[#001278]/30"
          }`}
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-[#02a2fd]"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
