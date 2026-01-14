/**
 * Footer Component
 * 
 * BlueAlly Brand Guidelines:
 * - Navy Dark/Black backgrounds in dark mode
 * - White/Light backgrounds in light mode
 * - Bright Blue (#02a2fd) for highlights
 * - DM Sans typography
 */

import { Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const footerLinks = {
  solutions: [
    { label: "AI Strategy", href: "#solution" },
    { label: "Use Case Workshop", href: "#methodology" },
    { label: "Implementation", href: "#methodology" },
    { label: "Managed Services", href: "#" },
  ],
  company: [
    { label: "About BlueAlly", href: "https://www.blueally.com/about" },
    { label: "Careers", href: "https://www.blueally.com/careers" },
    { label: "Contact", href: "#cta" },
    { label: "Blog", href: "https://www.blueally.com/blog" },
  ],
  resources: [
    { label: "Case Studies", href: "#success" },
    { label: "Whitepapers", href: "#" },
    { label: "Webinars", href: "#" },
    { label: "Partner Portal", href: "#" },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/company/blueally", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/blueally", label: "Twitter" },
];

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const scrollToSection = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.open(href, "_blank");
    }
  };

  return (
    <footer className={`theme-transition ${
      isDark 
        ? "bg-[#040822] border-t border-white/10" 
        : "bg-gray-50 border-t border-gray-200"
    }`}>
      <div className="container py-10 sm:py-12 md:py-16 px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 md:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <a href="/" className="inline-block mb-4 sm:mb-6">
              <img
                src={isDark ? "/images/blueally-logo-light.png" : "/images/blueally-logo-dark.png"}
                alt="BlueAlly"
                className="h-8 sm:h-10 w-auto"
              />
            </a>
            <p className={`text-sm sm:text-base mb-4 sm:mb-6 max-w-sm ${
              isDark ? "text-white/60" : "text-[#040822]/60"
            }`}>
              BlueAlly is your trusted partner for enterprise AI transformation. 
              We bridge the gap between strategy and execution to deliver measurable business outcomes.
            </p>
            <div className="flex gap-3 sm:gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-lg transition-colors ${
                    isDark 
                      ? "bg-white/10 hover:bg-white/20" 
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                  aria-label={social.label}
                >
                  <social.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${
                    isDark ? "text-white/70" : "text-[#040822]/70"
                  }`} />
                </a>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className={`font-semibold mb-3 sm:mb-4 text-sm sm:text-base ${
              isDark ? "text-white" : "text-[#040822]"
            }`}>Solutions</h4>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className={`text-xs sm:text-sm transition-colors ${
                      isDark 
                        ? "text-white/60 hover:text-white" 
                        : "text-[#040822]/60 hover:text-[#040822]"
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className={`font-semibold mb-3 sm:mb-4 text-sm sm:text-base ${
              isDark ? "text-white" : "text-[#040822]"
            }`}>Company</h4>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className={`text-xs sm:text-sm transition-colors ${
                      isDark 
                        ? "text-white/60 hover:text-white" 
                        : "text-[#040822]/60 hover:text-[#040822]"
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className={`font-semibold mb-3 sm:mb-4 text-sm sm:text-base ${
              isDark ? "text-white" : "text-[#040822]"
            }`}>Resources</h4>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className={`text-xs sm:text-sm transition-colors ${
                      isDark 
                        ? "text-white/60 hover:text-white" 
                        : "text-[#040822]/60 hover:text-[#040822]"
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className={`mt-8 sm:mt-12 pt-6 sm:pt-8 border-t ${
          isDark ? "border-white/10" : "border-gray-200"
        }`}>
          <div className={`flex flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm mb-6 sm:mb-8 ${
            isDark ? "text-white/60" : "text-[#040822]/60"
          }`}>
            <a 
              href="mailto:ai@blueally.com" 
              className={`flex items-center gap-1.5 sm:gap-2 transition-colors ${
                isDark ? "hover:text-white" : "hover:text-[#040822]"
              }`}
            >
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              ai@blueally.com
            </a>
            <a 
              href="tel:+18005551234" 
              className={`flex items-center gap-1.5 sm:gap-2 transition-colors ${
                isDark ? "hover:text-white" : "hover:text-[#040822]"
              }`}
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              1-800-555-1234
            </a>
            <span className="flex items-center gap-1.5 sm:gap-2">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Atlanta, GA | Nationwide
            </span>
          </div>

          {/* Bottom Bar */}
          <div className={`flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm ${
            isDark ? "text-white/50" : "text-[#040822]/50"
          }`}>
            <p>
              © {new Date().getFullYear()} BlueAlly Technology Solutions. All rights reserved.
            </p>
            <div className="flex gap-4 sm:gap-6">
              <a href="#" className={`transition-colors ${
                isDark ? "hover:text-white" : "hover:text-[#040822]"
              }`}>
                Privacy Policy
              </a>
              <a href="#" className={`transition-colors ${
                isDark ? "hover:text-white" : "hover:text-[#040822]"
              }`}>
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className={`border-t py-4 sm:py-6 ${
        isDark ? "border-white/10" : "border-gray-200"
      }`}>
        <div className="container px-4 sm:px-6">
          <div className={`flex flex-wrap items-center justify-center gap-2 sm:gap-4 md:gap-6 text-[10px] sm:text-xs ${
            isDark ? "text-white/40" : "text-[#040822]/40"
          }`}>
            <span>SOC 1 & SOC 2 Certified</span>
            <span className="hidden sm:inline">•</span>
            <span>ISO 27001</span>
            <span className="hidden sm:inline">•</span>
            <span>ISO 42001 (AI Governance)</span>
            <span className="hidden sm:inline">•</span>
            <span>ISO 9001</span>
            <span className="hidden sm:inline">•</span>
            <span>PCI Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
