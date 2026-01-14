/**
 * Footer Component
 * 
 * Simple, professional footer with BlueAlly branding.
 */

import { motion } from "framer-motion";
import { Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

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
    <footer className="bg-navy-dark/50 border-t border-border">
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="/" className="inline-block mb-6">
              <img
                src="/images/blueally-logo-light.png"
                alt="BlueAlly"
                className="h-10 w-auto"
              />
            </a>
            <p className="text-muted-foreground mb-6 max-w-sm">
              BlueAlly is your trusted partner for enterprise AI transformation. 
              We bridge the gap between strategy and execution to deliver measurable business outcomes.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground" />
                </a>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-8">
            <a 
              href="mailto:ai@blueally.com" 
              className="flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Mail className="w-4 h-4" />
              ai@blueally.com
            </a>
            <a 
              href="tel:+18005551234" 
              className="flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Phone className="w-4 h-4" />
              1-800-555-1234
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Atlanta, GA | Nationwide
            </span>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} BlueAlly Technology Solutions. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="border-t border-border py-6">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
            <span>SOC 1 & SOC 2 Certified</span>
            <span>•</span>
            <span>ISO 27001</span>
            <span>•</span>
            <span>ISO 42001 (AI Governance)</span>
            <span>•</span>
            <span>ISO 9001</span>
            <span>•</span>
            <span>PCI Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
