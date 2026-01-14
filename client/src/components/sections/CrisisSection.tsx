/**
 * Crisis Section
 * 
 * Presents the AI failure crisis with compelling statistics
 * and the unstructured data opportunity.
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Database, AlertTriangle } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: "$1.5T",
    label: "Corporate AI Investment",
    description: "The market is exploding. Companies are betting big on AI transformation.",
    color: "text-primary",
  },
  {
    icon: Database,
    value: "80%",
    label: "Unstructured Data",
    description: "Of corporate data is locked in documents, emails, and images—untapped.",
    color: "text-accent",
  },
  {
    icon: AlertTriangle,
    value: "95%",
    label: "Failure Rate",
    description: "Of GenAI pilots stall before production, showing no tangible value.",
    color: "text-destructive",
  },
];

function AnimatedCounter({ value, inView }: { value: string; inView: boolean }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, type: "spring" }}
    >
      {value}
    </motion.span>
  );
}

export default function CrisisSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="crisis" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-navy-dark/50" />
      
      <div className="container relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 block">
            The Challenge
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            The AI Opportunity is Here.
            <br />
            <span className="text-destructive">So is the 95% Failure Rate.</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            The market is pouring trillions into AI, but the vast majority of initiatives 
            are stuck in "pilot purgatory," failing to scale or deliver tangible ROI.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="stat-card group"
            >
              <div className={`inline-flex p-3 rounded-xl bg-secondary mb-4 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color}`}>
                <AnimatedCounter value={stat.value} inView={isInView} />
              </div>
              <div className="text-lg font-semibold text-foreground mb-2">
                {stat.label}
              </div>
              <p className="text-sm text-muted-foreground">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Data Transformation Visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative rounded-2xl overflow-hidden"
        >
          <img
            src="/images/data-unlock.png"
            alt="Transforming unstructured data into organized insights"
            className="w-full h-auto"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 text-center">
            <p className="text-lg md:text-xl font-medium text-foreground max-w-2xl mx-auto">
              <span className="text-primary">RAG + Generative AI</span> finally unlocks this reservoir, 
              turning "dark data" into decision-making fuel.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
