/**
 * Methodology Section
 * 
 * Presents BlueAlly's 7-step methodology with an interactive timeline.
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  GraduationCap, 
  Search, 
  PenTool, 
  ClipboardCheck, 
  ShoppingCart, 
  Code, 
  Rocket,
  ChevronRight
} from "lucide-react";

const steps = [
  {
    week: "Week 1",
    title: "AI Education Session",
    description: "Comprehensive briefing on AI trends, build patterns, platforms, and governance structures. We establish the success metrics framework.",
    icon: GraduationCap,
    deliverables: ["AI Strategy Brief", "Success Metrics Framework"],
  },
  {
    week: "Weeks 2-4",
    title: "Use Case Discovery & Prioritization",
    description: "Collaborative workshop for discovery, ranking, and ROI exercise. We identify and validate the highest-impact opportunities.",
    icon: Search,
    deliverables: ["Prioritized Use Case Portfolio", "Business Value Map"],
  },
  {
    week: "Weeks 5-6",
    title: "Design & Scope AI Applications",
    description: "Solution architecture design and integration pattern selection. We define exactly what will be built and how.",
    icon: PenTool,
    deliverables: ["Technical Architecture", "Development Scope Statement"],
  },
  {
    week: "Weeks 7-8",
    title: "Technology & Data Assessment",
    description: "Data quality audit, security posture analysis, and infrastructure readiness evaluation.",
    icon: ClipboardCheck,
    deliverables: ["Readiness Report", "Skills Development Plan"],
  },
  {
    week: "Weeks 9-10",
    title: "Technology Procurement",
    description: "Vendor selection, platform licensing, SLA establishment, and implementation timeline finalization.",
    icon: ShoppingCart,
    deliverables: ["Vendor Contracts", "Implementation Timeline"],
  },
  {
    week: "Weeks 11-16",
    title: "Application Development",
    description: "Agile pilot development with iterative testing, integration development, and user acceptance testing.",
    icon: Code,
    deliverables: ["Working Pilot Application", "Integration Documentation"],
  },
  {
    week: "Weeks 17-20",
    title: "Delivery & Optimization",
    description: "Production deployment, user training, change management, and performance baseline establishment.",
    icon: Rocket,
    deliverables: ["Production Deployment", "ROI Measurement Report"],
  },
];

export default function MethodologySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="methodology" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-cosmic" />
      
      <div className="container relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 block">
            Our Proven Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            From Idea to Impact in <span className="text-primary text-glow-cyan">20 Weeks</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our battle-tested 7-step framework eliminates uncertainty and delivers measurable results. 
            We guide you through every stage of your AI transformation.
          </p>
        </motion.div>

        {/* Methodology Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16 rounded-2xl overflow-hidden"
        >
          <img
            src="/images/methodology-flow.png"
            alt="7-step methodology visualization"
            className="w-full h-auto"
          />
        </motion.div>

        {/* Interactive Timeline */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Steps List */}
          <div className="lg:col-span-5">
            <div className="space-y-2">
              {steps.map((step, index) => (
                <motion.button
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                    activeStep === index
                      ? 'bg-primary/10 border border-primary/30'
                      : 'hover:bg-secondary/50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg transition-colors ${
                      activeStep === index ? 'bg-primary/20' : 'bg-secondary'
                    }`}>
                      <step.icon className={`w-5 h-5 ${
                        activeStep === index ? 'text-primary' : 'text-muted-foreground'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-muted-foreground">
                          {step.week}
                        </span>
                      </div>
                      <h4 className={`font-semibold truncate ${
                        activeStep === index ? 'text-foreground' : 'text-muted-foreground'
                      }`}>
                        {step.title}
                      </h4>
                    </div>
                    <ChevronRight className={`w-5 h-5 transition-transform ${
                      activeStep === index ? 'text-primary rotate-90' : 'text-muted-foreground'
                    }`} />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Step Detail */}
          <div className="lg:col-span-7">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="stat-card h-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/20">
                  {(() => {
                    const Icon = steps[activeStep].icon;
                    return <Icon className="w-6 h-6 text-primary" />;
                  })()}
                </div>
                <div>
                  <span className="text-sm font-mono text-primary">
                    {steps[activeStep].week}
                  </span>
                  <h3 className="text-2xl font-bold text-foreground">
                    {steps[activeStep].title}
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                {steps[activeStep].description}
              </p>

              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
                  Key Deliverables
                </h4>
                <ul className="space-y-2">
                  {steps[activeStep].deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      <span className="text-foreground">{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 grid sm:grid-cols-3 gap-6"
        >
          <div className="text-center p-6 rounded-xl glass">
            <div className="text-3xl font-bold text-accent mb-2">40%</div>
            <div className="text-sm text-muted-foreground">Faster Deployment</div>
          </div>
          <div className="text-center p-6 rounded-xl glass">
            <div className="text-3xl font-bold text-accent mb-2">35%</div>
            <div className="text-sm text-muted-foreground">Fewer Critical Issues</div>
          </div>
          <div className="text-center p-6 rounded-xl glass">
            <div className="text-3xl font-bold text-accent mb-2">2.6x</div>
            <div className="text-sm text-muted-foreground">More Likely to Succeed</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
