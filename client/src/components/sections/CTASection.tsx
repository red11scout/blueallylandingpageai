/**
 * CTA Section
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  ArrowRight, 
  CheckCircle2, 
  Calendar,
  Mail,
  Building2,
  User
} from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "@/contexts/ThemeContext";

const benefits = [
  "Complimentary 2-hour AI strategy session",
  "Prioritized use case identification",
  "Preliminary ROI assessment",
  "Custom roadmap outline",
];

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success("Thank you! We'll be in touch within 24 hours.");
  };

  return (
    <section 
      id="cta" 
      className={`py-16 sm:py-24 md:py-32 relative overflow-hidden theme-transition ${
        isDark 
          ? "bg-gradient-to-br from-[#040822] via-[#001278]/40 to-[#040822]" 
          : "bg-gradient-to-br from-[#cde5f1]/30 via-white to-[#cde5f1]/30"
      }`}
    >
      {/* Background */}
      {isDark && (
        <div className="absolute inset-0">
          <img
            src="/images/hero-constellation.png"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040822] via-[#040822]/80 to-transparent" />
        </div>
      )}
      
      <div className="container relative z-10 px-4 sm:px-6" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className={`text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4 block ${
              isDark ? "text-[#02a2fd]" : "text-[#001278]"
            }`}>
              Get Started Today
            </span>
            <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 ${
              isDark ? "text-white" : "text-[#040822]"
            }`}>
              Ready to Build Your
              <br />
              <span className="text-[#02a2fd]">AI Roadmap?</span>
            </h2>
            <p className={`text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 ${
              isDark ? "text-white/70" : "text-[#040822]/70"
            }`}>
              Your competition isn't waiting. Schedule your complimentary AI Use Case Workshop 
              and let our experts build a tailored, ROI-driven strategy for your business.
            </p>

            {/* Benefits List */}
            <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-2 sm:gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#36bf78] flex-shrink-0" />
                  <span className={`text-sm sm:text-base ${isDark ? "text-white" : "text-[#040822]"}`}>{benefit}</span>
                </motion.li>
              ))}
            </ul>

            {/* Trust Indicators */}
            <div className={`flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm ${
              isDark ? "text-white/60" : "text-[#040822]/60"
            }`}>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                Response within 24 hours
              </span>
              <span className="flex items-center gap-1.5 sm:gap-2">
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                No spam, ever
              </span>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={`p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border ${
              isDark 
                ? "bg-white/5 border-white/10 backdrop-blur-sm" 
                : "bg-white border-gray-200 shadow-lg"
            }`}>
              {isSubmitted ? (
                <div className="text-center py-6 sm:py-8">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#36bf78]/20 flex items-center justify-center mx-auto mb-4 sm:mb-6">
                    <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 text-[#36bf78]" />
                  </div>
                  <h3 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 ${
                    isDark ? "text-white" : "text-[#040822]"
                  }`}>
                    Thank You!
                  </h3>
                  <p className={isDark ? "text-white/70" : "text-[#040822]/70"}>
                    We've received your request and will be in touch within 24 hours 
                    to schedule your AI Strategy Workshop.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className={`text-lg sm:text-xl font-bold mb-4 sm:mb-6 ${
                    isDark ? "text-white" : "text-[#040822]"
                  }`}>
                    Schedule Your Free Workshop
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                    <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label htmlFor="firstName" className={isDark ? "text-white" : "text-[#040822]"}>
                          First Name
                        </Label>
                        <div className="relative">
                          <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
                            isDark ? "text-white/40" : "text-[#040822]/40"
                          }`} />
                          <Input
                            id="firstName"
                            name="firstName"
                            placeholder="John"
                            required
                            className={`pl-10 ${
                              isDark 
                                ? "bg-white/5 border-white/10 text-white placeholder:text-white/40" 
                                : "bg-gray-50 border-gray-200 text-[#040822] placeholder:text-[#040822]/40"
                            }`}
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label htmlFor="lastName" className={isDark ? "text-white" : "text-[#040822]"}>
                          Last Name
                        </Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          placeholder="Smith"
                          required
                          className={`${
                            isDark 
                              ? "bg-white/5 border-white/10 text-white placeholder:text-white/40" 
                              : "bg-gray-50 border-gray-200 text-[#040822] placeholder:text-[#040822]/40"
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2">
                      <Label htmlFor="email" className={isDark ? "text-white" : "text-[#040822]"}>
                        Work Email
                      </Label>
                      <div className="relative">
                        <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
                          isDark ? "text-white/40" : "text-[#040822]/40"
                        }`} />
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="john@company.com"
                          required
                          className={`pl-10 ${
                            isDark 
                              ? "bg-white/5 border-white/10 text-white placeholder:text-white/40" 
                              : "bg-gray-50 border-gray-200 text-[#040822] placeholder:text-[#040822]/40"
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2">
                      <Label htmlFor="company" className={isDark ? "text-white" : "text-[#040822]"}>
                        Company
                      </Label>
                      <div className="relative">
                        <Building2 className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
                          isDark ? "text-white/40" : "text-[#040822]/40"
                        }`} />
                        <Input
                          id="company"
                          name="company"
                          placeholder="Acme Corporation"
                          required
                          className={`pl-10 ${
                            isDark 
                              ? "bg-white/5 border-white/10 text-white placeholder:text-white/40" 
                              : "bg-gray-50 border-gray-200 text-[#040822] placeholder:text-[#040822]/40"
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:space-y-2">
                      <Label htmlFor="message" className={isDark ? "text-white" : "text-[#040822]"}>
                        Tell us about your AI goals (optional)
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="We're looking to automate our document processing workflow..."
                        rows={3}
                        className={`resize-none ${
                          isDark 
                            ? "bg-white/5 border-white/10 text-white placeholder:text-white/40" 
                            : "bg-gray-50 border-gray-200 text-[#040822] placeholder:text-[#040822]/40"
                        }`}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-[#02a2fd] hover:bg-[#02a2fd]/90 text-white font-semibold shadow-lg shadow-[#02a2fd]/25 group py-5 sm:py-6"
                    >
                      {isSubmitting ? (
                        "Submitting..."
                      ) : (
                        <>
                          Schedule My Workshop
                          <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>

                    <p className={`text-[10px] sm:text-xs text-center ${
                      isDark ? "text-white/50" : "text-[#040822]/50"
                    }`}>
                      By submitting, you agree to receive communications from BlueAlly. 
                      We respect your privacy.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
