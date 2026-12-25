"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import { siteConfig } from "@/data/config";

export default function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="section-padding relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-foreground mb-4">
            <span className="text-muted-foreground">Education</span>
          </h2>
          <div className="w-16 h-[2px] bg-foreground rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {siteConfig.education.map((edu) => (
            <motion.article
              key={`${edu.degree}-${edu.institution}`}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className="glass-card rounded-xl p-6 sm:p-8 hover:border-foreground/30 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-lg border border-border bg-muted/50 flex items-center justify-center text-foreground">
                    <GraduationCap size={22} aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl sm:text-2xl font-bold font-heading text-foreground tracking-tight">
                      {edu.degree}
                    </h3>
                    <p className="text-base font-medium text-foreground/85">
                      {edu.institution}
                    </p>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-2 max-w-3xl">
                      {edu.description}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-secondary-foreground border border-border text-xs sm:text-sm font-medium w-fit shrink-0">
                  <Calendar size={13} aria-hidden="true" />
                  {edu.duration}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
