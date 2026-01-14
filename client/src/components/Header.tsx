/**
 * Header Component
 * 
 * BlueAlly Brand Guidelines:
 * - Uses official BlueAlly logo
 * - DM Sans typography
 * - Brand colors: Navy Dark, Bright Blue
 * - Includes day/night mode toggle
 * - Fully responsive with mobile menu
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "@/contexts/ThemeContext";

const navLinks = [
  { label: "The Challenge", href: "#crisis" },
  { label: "Our Solution", href: "#solution" },
  { label: "Methodology", href: "#methodology" },
  { label: "Success Stories", href: "#success" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 theme-transition ${
        isScrolled
          ? isDark 
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg" 
            : "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      } ${isScrolled ? "py-2 sm:py-3" : "py-3 sm:py-5"}`}
    >
      <div className="container flex items-center justify-between">
        {/* Logo - switches based on theme */}
        <a href="/" className="flex items-center gap-3 group flex-shrink-0">
          <img
            src={isDark ? "/images/blueally-logo-light.png" : "/images/blueally-logo-dark.png"}
            alt="BlueAlly"
            className="h-7 sm:h-8 md:h-10 w-auto transition-opacity duration-300"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group whitespace-nowrap"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Right Side: Theme Toggle + CTA */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Theme Toggle - Always visible */}
          <ThemeToggle />
          
          {/* CTA Button - Hidden on mobile, shown in mobile menu */}
          <div className="hidden md:block">
            <Button
              onClick={() => scrollToSection("#cta")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-4 lg:px-6 text-sm"
            >
              Schedule Workshop
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-background/98 backdrop-blur-md border-t border-border"
          >
            <nav className="container py-4 sm:py-6 flex flex-col gap-2 sm:gap-4">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left text-base font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors py-3 px-4 rounded-lg"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Button
                  onClick={() => scrollToSection("#cta")}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold mt-2 w-full py-6 text-base"
                >
                  Schedule Workshop
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
