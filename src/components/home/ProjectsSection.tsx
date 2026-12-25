"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig, type Project } from "@/data/config";
import { ChevronDown, ChevronUp, Lock, ShieldCheck, Radio, Database, Layers, Printer } from "lucide-react";

function AssetOneDiagram() {
  return (
    <div
      className="rounded-xl border border-border bg-muted/50 p-5 sm:p-6 space-y-4"
      role="img"
      aria-label="Architectural diagram of AssetOne multi-tenant SaaS system showing client interfaces, RBAC and tenant context API, PostgreSQL with Row-Level Security and Durable Outbox, and RFID gate integration via Socket.IO"
    >
      <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border pb-3">
        <span>ASSET-ONE // SYSTEM ARCHITECTURE</span>
        <span className="px-2 py-0.5 rounded bg-secondary text-secondary-foreground border border-border">
          Multi-Tenant SaaS
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="rounded-lg border border-border bg-card p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 font-semibold text-foreground">
            <Layers size={14} aria-hidden="true" />
            <span>Client &amp; Modules</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Next.js · React · TS · Tailwind · MUI
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 font-semibold text-foreground">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>API &amp; Tenant Isolation</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Node.js · Express · RBAC · Context Propagation
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 font-semibold text-foreground">
            <Database size={14} aria-hidden="true" />
            <span>PostgreSQL + RLS</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Prisma ORM · Row-Level Security · Durable Outbox
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-medium text-foreground">
          <Radio size={14} aria-hidden="true" />
          <span>RFID Gates &amp; Socket.IO Real-Time Pipeline</span>
        </div>
        <span className="font-mono text-muted-foreground">
          Heartbeat · Ack · Atomic Claim &amp; Retry
        </span>
      </div>
    </div>
  );
}

function VsmsDiagram() {
  return (
    <div
      className="rounded-xl border border-border bg-muted/50 p-5 sm:p-6 space-y-4"
      role="img"
      aria-label="Workflow diagram of VSMS showing RFID tag printing, tag-to-asset mapping, license activation, and Muthoot Finance enterprise support"
    >
      <div className="flex items-center justify-between text-xs font-mono text-muted-foreground border-b border-border pb-3">
        <span>VSMS // INTEGRATION WORKFLOW</span>
        <span className="px-2 py-0.5 rounded bg-secondary text-secondary-foreground border border-border">
          RFID &amp; Licensing
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="rounded-lg border border-border bg-card p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 font-semibold text-foreground">
            <Printer size={14} aria-hidden="true" />
            <span>RFID Tag Printing &amp; Mapping</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Physical tag encoding paired with tag-to-asset lifecycle binding.
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-3 space-y-1.5">
          <div className="flex items-center gap-1.5 font-semibold text-foreground">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>Licensing &amp; Enterprise Support</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            License activation integration and Muthoot Finance application support.
          </p>
        </div>
      </div>
    </div>
  );
}

function EnterpriseProjectCard({ project, index }: { project: Project; index: number }) {
  const [showAllDetails, setShowAllDetails] = useState(index === 0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 28 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="glass-card rounded-xl p-6 sm:p-8 lg:p-10 space-y-8 hover:border-foreground/30 transition-colors"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary text-primary-foreground">
              {project.category}
            </span>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground border border-border">
              {project.type}
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-foreground tracking-tight pt-1">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground">{project.context}</p>
        </div>

        {project.isPrivateEnterprise && (
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-muted/60 text-xs font-medium text-foreground shrink-0 w-fit">
            <Lock size={14} aria-hidden="true" />
            <span>Private Enterprise Project</span>
          </div>
        )}
      </div>

      {/* Overview & Architecture Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Project Overview
          </h4>
          <p className="text-base text-muted-foreground leading-relaxed">
            {project.overview}
          </p>

          {project.contributions && (
            <div className="pt-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Key Contributions
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {project.contributions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-foreground shrink-0" aria-hidden="true" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="lg:col-span-6">
          {project.diagramType === "assetone" ? <AssetOneDiagram /> : <VsmsDiagram />}
        </div>
      </div>

      {/* Expandable Case Study Details for AssetOne */}
      {(project.modules || project.technicalContributions || project.highlights) && (
        <div className="border-t border-border pt-6 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h4 className="text-sm font-semibold text-foreground">
              Case Study: Functional Modules, Architecture &amp; Engineering Highlights
            </h4>
            <button
              type="button"
              onClick={() => setShowAllDetails((prev) => !prev)}
              aria-expanded={showAllDetails}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary transition-colors cursor-pointer"
            >
              {showAllDetails ? (
                <>
                  Hide Details
                  <ChevronUp size={14} aria-hidden="true" />
                </>
              ) : (
                <>
                  View Case Study
                  <ChevronDown size={14} aria-hidden="true" />
                </>
              )}
            </button>
          </div>

          {showAllDetails && (
            <div className="space-y-8">
              {project.modules && (
                <div>
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Core Functional Modules
                  </h5>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                    {project.modules.map((mod) => (
                      <div
                        key={mod}
                        className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs font-medium text-foreground"
                      >
                        {mod}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.technicalContributions && (
                <div>
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Technical Contributions
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {project.technicalContributions.map((group) => (
                      <div
                        key={group.group}
                        className="rounded-lg border border-border bg-background p-4 space-y-2.5"
                      >
                        <h6 className="text-xs font-semibold text-foreground">
                          {group.group}
                        </h6>
                        <ul className="space-y-1.5 text-xs text-muted-foreground">
                          {group.items.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1 w-1 rounded-full bg-foreground shrink-0" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.highlights && (
                <div>
                  <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Engineering Case-Study Highlights
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {project.highlights.map((highlight) => (
                      <div
                        key={highlight.title}
                        className="rounded-lg border border-border bg-muted/30 p-4 space-y-2"
                      >
                        <h6 className="text-sm font-semibold text-foreground">
                          {highlight.title}
                        </h6>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {highlight.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Verified Tech Stack */}
      <div className="pt-4 border-t border-border">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground border border-border"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-foreground mb-4">
            Featured <span className="text-muted-foreground">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg">
            Enterprise systems built and supported in production, highlighting multi-tenant architecture, real-time RFID integration, and reliable backend engineering.
          </p>
        </motion.div>

        <div className="space-y-12">
          {siteConfig.projects.map((project, index) => (
            <EnterpriseProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
