/**
 * Success Stories Section
 * 
 * Showcases real client success stories with impressive metrics.
 */

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  Building2, 
  HardHat, 
  Quote,
  ChevronLeft,
  ChevronRight,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stories = [
  {
    id: "healthcare",
    industry: "Healthcare Billing",
    icon: Building2,
    quote: "BlueAlly's workshop changed everything. We went from exploring AI possibilities to deploying production solutions that save us 8x compared to AWS.",
    author: "VP of Infrastructure",
    company: "Healthcare Technology Company",
    metrics: [
      { value: "$2.68M", label: "Cisco UCS Revenue" },
      { value: "8x", label: "Cost Savings vs. AWS" },
      { value: "83%", label: "Reduced Touchpoints" },
      { value: "32", label: "GPUs Deployed" },
    ],
    useCases: [
      "GenAI-powered billing automation",
      "Document processing pipeline",
      "Customer service AI assistant",
    ],
  },
  {
    id: "construction",
    industry: "Construction Firm",
    icon: HardHat,
    quote: "The workshop changed the conversation from 'Should we do AI?' to 'How fast can we implement these three use cases?' We eliminated the uncertainty and risk that typically stalls AI initiatives.",
    author: "AI Practice Leader",
    company: "National Construction Company",
    metrics: [
      { value: "$111.9M", label: "Validated Value" },
      { value: "5", label: "Use Cases Identified" },
      { value: "220", label: "Page Roadmap" },
      { value: "7 Figures", label: "Contract Value" },
    ],
    useCases: [
      "AI Roof Inspection ($45.2M ROI)",
      "Predictive Maintenance ($38.7M ROI)",
      "Automated Proposals ($28.0M ROI)",
    ],
  },
];

export default function SuccessStoriesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeStory, setActiveStory] = useState(0);

  const nextStory = () => {
    setActiveStory((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setActiveStory((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const story = stories[activeStory];

  return (
    <section id="success" className="py-24 md:py-32 relative overflow-hidden bg-navy-dark/30">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/success-metrics.png"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>
      
      <div className="container relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-accent uppercase tracking-wider mb-4 block">
            Proven Results
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            From Workshop to <span className="text-accent text-glow-teal">Millions in Value</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our methodology changes the conversation from "Should we do AI?" to 
            "How fast can we implement our top use cases?"
          </p>
        </motion.div>

        {/* Story Card */}
        <motion.div
          key={story.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-2 gap-8 items-stretch"
        >
          {/* Quote Side */}
          <div className="stat-card flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-accent/20">
                  <story.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <span className="text-sm font-mono text-accent">Success Story</span>
                  <h3 className="text-xl font-bold text-foreground">{story.industry}</h3>
                </div>
              </div>

              <div className="relative mb-8">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary/20" />
                <p className="text-lg text-foreground leading-relaxed pl-6 italic">
                  "{story.quote}"
                </p>
              </div>

              <div className="mb-8">
                <div className="font-semibold text-foreground">{story.author}</div>
                <div className="text-sm text-muted-foreground">{story.company}</div>
              </div>
            </div>

            {/* Use Cases */}
            <div className="pt-6 border-t border-border">
              <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
                Winning Use Cases
              </h4>
              <ul className="space-y-2">
                {story.useCases.map((useCase) => (
                  <li key={useCase} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Metrics Side */}
          <div className="grid grid-cols-2 gap-4">
            {story.metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="stat-card text-center flex flex-col justify-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary text-glow-cyan mb-2">
                  {metric.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <Button
            variant="outline"
            size="icon"
            onClick={prevStory}
            className="rounded-full border-border hover:bg-secondary"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          
          <div className="flex gap-2">
            {stories.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStory(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === activeStory
                    ? 'bg-primary w-6'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={nextStory}
            className="rounded-full border-border hover:bg-secondary"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
