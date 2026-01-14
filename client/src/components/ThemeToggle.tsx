/**
 * ThemeToggle Component
 * 
 * BlueAlly Brand Guidelines compliant day/night mode toggle.
 * Uses Sun/Moon icons with smooth transitions.
 */

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      className={`relative p-2 rounded-lg transition-all duration-300 hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring ${className}`}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="relative w-5 h-5"
      >
        {isDark ? (
          <Moon className="w-5 h-5 text-bright-blue absolute inset-0" />
        ) : (
          <Sun className="w-5 h-5 text-amber-500 absolute inset-0" />
        )}
      </motion.div>
    </button>
  );
}
