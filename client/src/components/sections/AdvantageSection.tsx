/**
 * Advantage Section
 * 
 * Presents BlueAlly's unique competitive positioning as the bridge
 * between strategy and execution.
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Lightbulb, 
  Wrench, 
  Zap,
  Shield,
  Clock,
  Users
} from "lucide-react";

const advantages = [
  {
    icon: Lightbulb,
    title: "Strategy + Execution",
    description: "We design the strategy in the boardroom and deploy the infrastructure in the data center.",
  },
  {
    icon: Shield,
    title: "Single-Point Accountability",
    description: "One partner, one contract, one throat to choke. No finger-pointing between vendors.",
  },
  {
    icon: Clock,
    title: "40% Faster Deployment",
    description: "Streamlined procurement and pre-integrated components accelerate your time-to-value.",
  },
  {
    icon: Users,
    title: "Enterprise Expertise",
    description: "ISO 42001 certified. SOC 1 & 2 compliant. Trusted by Fortune 500 companies.",
  },
];

export default function AdvantageSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-navy-dark/30" />
      
      <div className="container relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 block">
            The BlueAlly Advantage
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            The <span className="text-primary text-glow-cyan">Single-Vendor</span> Edge
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Why juggle a dozen vendors? BlueAlly is the only partner who can both design the strategy 
            and deploy the infrastructure—under one roof.
          </p>
        </motion.div>

        {/* Bridge Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16 rounded-2xl overflow-hidden"
        >
          <img
            src="/images/partner-bridge.png"
            alt="BlueAlly bridges strategy and execution"
            className="w-full h-auto"
          />
        </motion.div>

        {/* Competitive Positioning */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid lg:grid-cols-2 gap-8 mb-16"
        >
          {/* Positioning Chart */}
          <div className="stat-card">
            <h3 className="text-xl font-bold text-foreground mb-6">
              Market Positioning
            </h3>
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Axes */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
              <div className="absolute left-0 right-0 bottom-0 h-px bg-border" />
              
              {/* Labels */}
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 -rotate-90 text-xs text-muted-foreground whitespace-nowrap">
                Strategic Value ↑
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-6 text-xs text-muted-foreground">
                Execution Capability →
              </div>

              {/* Quadrants */}
              <div className="absolute inset-4 grid grid-cols-2 grid-rows-2 gap-2">
                <div className="bg-muted/20 rounded-lg flex items-center justify-center p-4">
                  <div className="text-center">
                    <Lightbulb className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                    <span className="text-xs text-muted-foreground">Global SIs</span>
                    <div className="text-xs text-muted-foreground/60">"Thinkers"</div>
                  </div>
                </div>
                <div className="bg-primary/20 rounded-lg flex items-center justify-center p-4 border-2 border-primary glow-cyan">
                  <div className="text-center">
                    <Zap className="w-8 h-8 text-primary mx-auto mb-2" />
                    <span className="text-sm font-bold text-primary">BlueAlly</span>
                    <div className="text-xs text-primary/80">"The Bridge"</div>
                  </div>
                </div>
                <div className="bg-muted/10 rounded-lg flex items-center justify-center p-4">
                  <div className="text-center">
                    <span className="text-xs text-muted-foreground/60">Niche Boutiques</span>
                  </div>
                </div>
                <div className="bg-muted/20 rounded-lg flex items-center justify-center p-4">
                  <div className="text-center">
                    <Wrench className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                    <span className="text-xs text-muted-foreground">Large VARs</span>
                    <div className="text-xs text-muted-foreground/60">"Doers"</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Advantages List */}
          <div className="space-y-4">
            {advantages.map((advantage, index) => (
              <motion.div
                key={advantage.title}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="solution-card"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 flex-shrink-0">
                    <advantage.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">
                      {advantage.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <blockquote className="text-xl md:text-2xl font-medium text-foreground max-w-3xl mx-auto italic">
            "We are the only partner who can <span className="text-primary">design the strategy</span> in 
            the boardroom and <span className="text-accent">deploy the infrastructure</span> in the data center."
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
