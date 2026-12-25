"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/data/config";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-foreground mb-4">
            Professional <span className="text-muted-foreground">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg">
            Enterprise full-stack software development and MERN application engineering experience.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Vertical Timeline Rail */}
          <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-border rounded-full">
            <motion.div
              className="absolute top-0 left-0 w-full bg-foreground rounded-full"
              style={{ height: prefersReducedMotion ? "100%" : lineHeight }}
            />
          </div>

          <div className="space-y-10">
            {siteConfig.experience.map((item, index) => (
              <motion.article
                key={`${item.company}-${item.duration}`}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="relative group"
              >
                {/* Timeline Marker */}
                <div className="absolute -left-8 sm:-left-12 top-6 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-card border border-border flex items-center justify-center z-10 group-hover:border-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-xs">
                  <Briefcase size={14} aria-hidden="true" />
                </div>

                {/* Experience Card */}
                <div className="glass-card p-6 sm:p-8 rounded-xl group-hover:border-foreground/30 transition-colors space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground font-heading tracking-tight">
                          {item.role}
                        </h3>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border">
                          {item.employmentType}
                        </span>
                      </div>
                      <p className="text-base font-semibold text-foreground/85">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1.5 text-xs sm:text-sm text-muted-foreground shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-primary-foreground font-medium w-fit">
                        <Calendar size={13} aria-hidden="true" />
                        {item.duration}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={13} aria-hidden="true" />
                          {item.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {item.overview}
                  </p>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                      Key Contributions &amp; Responsibilities
                    </h4>
                    <ul className="space-y-2 text-sm sm:text-[15px] text-muted-foreground">
                      {item.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-foreground shrink-0"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
