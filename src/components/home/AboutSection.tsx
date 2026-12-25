"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Building2, GraduationCap, MapPin, Terminal } from "lucide-react";
import { siteConfig } from "@/data/config";

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-foreground mb-4">
            About <span className="text-muted-foreground">Me</span>
          </h2>
          <div className="w-16 h-[2px] bg-foreground rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Profile Summary Card */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="glass-card rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-4">
                <div
                  className="h-16 w-16 shrink-0 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-heading text-xl font-bold tracking-tight border border-border"
                  role="img"
                  aria-label="Monogram avatar for Muhammed Jaseer VP"
                >
                  MJ
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold text-foreground truncate">
                    {siteConfig.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{siteConfig.role}</p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-border text-sm">
                <div className="flex items-start gap-3 text-muted-foreground">
                  <Building2 size={16} className="mt-0.5 shrink-0 text-foreground" aria-hidden="true" />
                  <span>Software Developer at Nesa Software Pvt Ltd</span>
                </div>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-foreground" aria-hidden="true" />
                  <span>Infopark, Kochi · {siteConfig.location}</span>
                </div>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <GraduationCap size={16} className="mt-0.5 shrink-0 text-foreground" aria-hidden="true" />
                  <span>B.Sc. Computer Science, University of Calicut</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground mb-3">
                  <Terminal size={14} aria-hidden="true" />
                  <span>Core Focus Areas</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="text-xs font-medium px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground border border-border"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio Paragraphs */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-5"
          >
            {siteConfig.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base sm:text-lg leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
