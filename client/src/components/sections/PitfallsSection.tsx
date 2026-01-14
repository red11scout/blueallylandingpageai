/**
 * Pitfalls Section
 * 
 * Presents the 5 deadly pitfalls that cause AI initiatives to fail.
 * Uses interactive cards with hover effects.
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

  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-navy-dark/30">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>
      
      <div className="container relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-destructive uppercase tracking-wider mb-4 block">
            The 5 Deadly Pitfalls
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Why AI Initiatives <span className="text-destructive">Fail</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Research from MIT, McKinsey, and BCG reveals a pattern. Failure isn't random—it's predictable. 
            Are you making these mistakes?
          </p>
        </motion.div>

        {/* Pitfalls Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pitfalls.map((pitfall, index) => (
            <motion.div
              key={pitfall.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`pitfall-card ${index === 4 ? 'lg:col-span-1 lg:col-start-2' : ''}`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-destructive/10">
                    <pitfall.icon className="w-5 h-5 text-destructive" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">
                    {pitfall.number}
                  </span>
                </div>
                <XCircle className="w-5 h-5 text-destructive/40" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3">
                {pitfall.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {pitfall.description}
              </p>

              {/* Stat */}
              <div className="pt-4 border-t border-border">
                <div className="text-2xl font-bold text-destructive mb-1">
                  {pitfall.stat}
                </div>
                <div className="text-xs text-muted-foreground">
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
          className="text-center mt-16"
        >
          <p className="text-xl md:text-2xl font-medium text-foreground max-w-2xl mx-auto">
            The result? <span className="text-destructive">Missed opportunities</span>, wasted budgets, 
            and lost C-suite confidence in AI's ability to deliver.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
