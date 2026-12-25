"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container, Layers, Radio, Server, Shield } from "lucide-react";
import { siteConfig, type EngineeringHighlight } from "@/data/config";

const highlightIconMap: Record<EngineeringHighlight["iconName"], React.ReactNode> = {
  shield: <Shield size={20} aria-hidden="true" />,
  radio: <Radio size={20} aria-hidden="true" />,
  server: <Server size={20} aria-hidden="true" />,
  container: <Container size={20} aria-hidden="true" />,
  layers: <Layers size={20} aria-hidden="true" />,
};

export default function EngineeringHighlightsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="highlights" className="section-padding relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-foreground mb-4">
            Engineering <span className="text-muted-foreground">Highlights</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg">
            Practical architectural patterns and production engineering areas applied across enterprise platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.engineeringHighlights.map((highlight, index) => (
            <motion.article
              key={highlight.title}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`glass-card rounded-xl p-6 space-y-4 hover:border-foreground/30 transition-colors ${
                index === siteConfig.engineeringHighlights.length - 1
                  ? "md:col-span-2 lg:col-span-2"
                  : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg border border-border bg-muted/50 flex items-center justify-center text-foreground shrink-0">
                  {highlightIconMap[highlight.iconName]}
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground tracking-tight">
                  {highlight.title}
                </h3>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {highlight.summary}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-border">
                {highlight.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-xs sm:text-sm text-foreground/85"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-foreground shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
