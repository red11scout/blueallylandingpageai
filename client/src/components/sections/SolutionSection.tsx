/**
 * Solution Section
 * 
 * Presents BlueAlly's unique value proposition and how it solves
 * each of the 5 pitfalls.
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  CheckCircle2, 
  Target, 
  Users, 
  Map, 
  Rocket, 
  Handshake,
  ArrowRight
} from "lucide-react";

const solutions = [
  {
    pitfall: "No Clear ROI",
    solution: "Validated ROI",
    description: "Every use case is mapped to specific financial KPIs before development begins.",
    icon: Target,
  },
  {
    pitfall: "Lack of Sponsorship",
    solution: "Executive Alignment",
    description: "We engage C-suite stakeholders from day one, ensuring organizational buy-in.",
    icon: Users,
  },
  {
    pitfall: "Too Many Use Cases",
    solution: "Prioritized Focus",
    description: "Our 'Focus on Three' methodology selects only the highest-impact initiatives.",
    icon: Map,
  },
  {
    pitfall: "Pilot Purgatory",
    solution: "Execution Roadmap",
    description: "A detailed, timeline-driven plan that takes you from pilot to production.",
    icon: Rocket,
  },
  {
    pitfall: "Going Solo",
    solution: "Trusted Partnership",
    description: "Single-vendor accountability from strategy through deployment and beyond.",
    icon: Handshake,
  },
];

export default function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="solution" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/30 via-background to-background" />
      
      <div className="container relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-accent uppercase tracking-wider mb-4 block">
            The BlueAlly Difference
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            We Don't Sell AI Tools.
            <br />
            <span className="text-accent text-glow-teal">We Sell the Roadmap.</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Transforming abstract possibilities into execution-ready strategy. 
            Our AI Use Case Workshop addresses every pitfall before you write a single line of code.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {solutions.map((item, index) => (
            <motion.div
              key={item.solution}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`solution-card ${index === 4 ? 'lg:col-span-1 lg:col-start-2' : ''}`}
            >
              {/* Pitfall to Solution */}
              <div className="flex items-center gap-2 mb-4 text-sm">
                <span className="text-destructive/70 line-through">{item.pitfall}</span>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
                <span className="text-accent font-semibold">{item.solution}</span>
              </div>

              {/* Icon */}
              <div className="p-3 rounded-xl bg-accent/10 inline-flex mb-4">
                <item.icon className="w-6 h-6 text-accent" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3">
                {item.solution}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>

              {/* Check indicator */}
              <div className="mt-4 pt-4 border-t border-border flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                <span className="text-xs text-accent font-medium">Solved by BlueAlly</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Central Value Prop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative rounded-2xl overflow-hidden p-8 md:p-12 glass text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5" />
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Define the Strategy. Validate the ROI. Build the Roadmap.
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our proprietary <span className="text-primary font-semibold">AI Use Case Workshop</span> is 
              the first step to transforming your AI ambitions into measurable business outcomes.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
