"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Copy, Mail, Terminal } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { siteConfig } from "@/data/config";
import Link from "next/link";
import { useEffect, useState } from "react";

const codeTabs = {
  "developer.ts": {
    plainText: `export const developer = {
  name: "Muhammed Jaseer VP",
  role: "Full Stack Software Developer",
  company: "Nesa Software Pvt Ltd",
  location: "Infopark, Kochi, Kerala",
  focus: [
    "Multi-Tenant SaaS",
    "RBAC & PostgreSQL RLS",
    "RFID & Socket.IO",
  ],
  education: "B.Sc. Computer Science",
} as const;`,
  },
  "stack.sh": {
    plainText: `$ jaseer --stack
frontend   Next.js · React · TypeScript · Tailwind
backend    Node.js · Express.js · REST · Socket.IO
database   PostgreSQL · Prisma ORM · MongoDB
security   Multi-Tenant · RBAC · PostgreSQL RLS
devops     Docker · AWS · Nginx · Git`,
  },
} as const;

type TabKey = keyof typeof codeTabs;

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TabKey>("developer.ts");
  const [copied, setCopied] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const spotlightX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const spotlightY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 260);
      mouseY.set(e.clientY - 260);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeTabs[activeTab].plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-1rem)] flex items-center justify-center overflow-hidden pt-28 pb-16 lg:pt-24 lg:pb-20"
    >
      {/* Vercel-style Architectural Grid & GPU-driven Monochrome Spotlight */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-vercel-grid [mask-image:radial-gradient(ellipse_80%_65%_at_50%_40%,#000_35%,transparent_100%)] opacity-70" />
        {!prefersReducedMotion && (
          <motion.div
            className="hidden md:block absolute top-0 left-0 w-[520px] h-[520px] rounded-full bg-foreground/[0.04] blur-[100px] will-change-transform"
            style={{ x: spotlightX, y: spotlightY }}
          />
        )}
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Primary Introduction */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-xs"
            >
              <span className="h-2 w-2 rounded-full bg-foreground" aria-hidden="true" />
              <span>Software Developer @ Nesa Software · {siteConfig.location}</span>
            </motion.div>

            <div className="space-y-3">
              <motion.p
                {...fadeUp(0.06)}
                className="text-sm sm:text-base font-medium text-muted-foreground tracking-tight"
              >
                Hi, I&apos;m
              </motion.p>

              <motion.h1
                {...fadeUp(0.1)}
                className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tighter text-foreground leading-[1.08]"
              >
                <span className="text-gradient">{siteConfig.name}</span>
              </motion.h1>

              <motion.p
                {...fadeUp(0.16)}
                className="text-xl sm:text-2xl text-muted-foreground font-medium tracking-tight"
              >
                {siteConfig.role}
              </motion.p>
            </div>

            <motion.p
              {...fadeUp(0.22)}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 text-balance"
            >
              {siteConfig.tagline}
            </motion.p>

            <motion.div
              {...fadeUp(0.28)}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2"
            >
              <Link
                href="#projects"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 text-sm font-medium shadow-xs transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                View My Projects
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="#contact"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-card text-foreground px-5 text-sm font-medium shadow-xs transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Contact Me
              </Link>

              <div className="inline-flex h-11 items-center gap-1 border border-border bg-card px-1.5 rounded-lg shadow-xs">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="GitHub Profile"
                >
                  <FaGithub size={17} aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedin size={17} aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.socials.email}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="Send Email"
                >
                  <Mail size={17} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive TypeScript & Terminal Card */}
          <motion.div {...fadeUp(0.2)} className="lg:col-span-6 xl:col-span-5">
            <div className="glass-card rounded-xl overflow-hidden shadow-sm">
              {/* Editor / Terminal Header */}
              <div className="flex items-center justify-between border-b border-border bg-muted/60 px-3 sm:px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="hidden sm:flex items-center gap-1.5 mr-1" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full border border-border bg-background" />
                    <span className="h-2.5 w-2.5 rounded-full border border-border bg-background" />
                    <span className="h-2.5 w-2.5 rounded-full border border-border bg-background" />
                  </div>

                  <div role="tablist" aria-label="Developer code preview tabs" className="flex items-center gap-1">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "developer.ts"}
                      onClick={() => setActiveTab("developer.ts")}
                      className={`px-2.5 py-1 rounded-md font-mono text-xs transition-colors cursor-pointer ${
                        activeTab === "developer.ts"
                          ? "bg-card text-foreground border border-border shadow-2xs font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      developer.ts
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "stack.sh"}
                      onClick={() => setActiveTab("stack.sh")}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-xs transition-colors cursor-pointer ${
                        activeTab === "stack.sh"
                          ? "bg-card text-foreground border border-border shadow-2xs font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Terminal size={11} aria-hidden="true" />
                      stack.sh
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy snippet to clipboard"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check size={12} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code / Terminal Body */}
              <div className="p-4 sm:p-5 overflow-x-auto bg-card font-mono text-xs sm:text-[13px] leading-relaxed">
                {activeTab === "developer.ts" ? (
                  <pre className="text-foreground">
                    <code>
                      {[
                        <>
                          <span className="text-muted-foreground">export const</span>{" "}
                          <span className="font-semibold text-foreground">developer</span>{" "}
                          <span className="text-muted-foreground">=</span> {"{"}
                        </>,
                        <>
                          {"  "}
                          <span className="text-muted-foreground">name:</span>{" "}
                          <span className="text-foreground">&quot;Muhammed Jaseer VP&quot;</span>,
                        </>,
                        <>
                          {"  "}
                          <span className="text-muted-foreground">role:</span>{" "}
                          <span className="text-foreground">&quot;Full Stack Software Developer&quot;</span>,
                        </>,
                        <>
                          {"  "}
                          <span className="text-muted-foreground">company:</span>{" "}
                          <span className="text-foreground">&quot;Nesa Software Pvt Ltd&quot;</span>,
                        </>,
                        <>
                          {"  "}
                          <span className="text-muted-foreground">location:</span>{" "}
                          <span className="text-foreground">&quot;Infopark, Kochi, Kerala&quot;</span>,
                        </>,
                        <>
                          {"  "}
                          <span className="text-muted-foreground">focus:</span> [
                        </>,
                        <>
                          {"    "}
                          <span className="text-foreground">&quot;Multi-Tenant SaaS&quot;</span>,
                        </>,
                        <>
                          {"    "}
                          <span className="text-foreground">&quot;RBAC &amp; PostgreSQL RLS&quot;</span>,
                        </>,
                        <>
                          {"    "}
                          <span className="text-foreground">&quot;RFID &amp; Socket.IO&quot;</span>,
                        </>,
                        <>
                          {"  "}],
                        </>,
                        <>
                          {"  "}
                          <span className="text-muted-foreground">education:</span>{" "}
                          <span className="text-foreground">&quot;B.Sc. Computer Science&quot;</span>,
                        </>,
                        <>
                          {"}"} <span className="text-muted-foreground">as const</span>;
                        </>,
                      ].map((line, i) => (
                        <div key={i} className="flex">
                          <span
                            className="w-6 shrink-0 select-none text-right pr-3 text-muted-foreground/50"
                            aria-hidden="true"
                          >
                            {i + 1}
                          </span>
                          <span className="whitespace-pre">{line}</span>
                        </div>
                      ))}
                    </code>
                  </pre>
                ) : (
                  <pre className="text-foreground space-y-1.5">
                    <code>
                      <div className="flex items-center gap-2 pb-1 text-muted-foreground">
                        <span className="select-none font-semibold text-foreground">$</span>
                        <span>jaseer --stack</span>
                      </div>
                      {[
                        { key: "frontend", val: "Next.js · React · TypeScript · Tailwind" },
                        { key: "backend ", val: "Node.js · Express.js · REST · Socket.IO" },
                        { key: "database", val: "PostgreSQL · Prisma ORM · MongoDB" },
                        { key: "security", val: "Multi-Tenant · RBAC · PostgreSQL RLS" },
                        { key: "devops  ", val: "Docker · AWS · Nginx · Git" },
                      ].map((row) => (
                        <div key={row.key} className="flex gap-4 whitespace-pre">
                          <span className="text-muted-foreground">{row.key}</span>
                          <span className="text-foreground">{row.val}</span>
                        </div>
                      ))}
                    </code>
                  </pre>
                )}
              </div>

              {/* Editor Status Footer */}
              <div className="flex items-center justify-between border-t border-border bg-muted/40 px-4 py-2.5 text-[11px] font-mono text-muted-foreground">
                <span>
                  {activeTab === "developer.ts" ? "TypeScript · strict" : "zsh · ready"}
                </span>
                <Link
                  href="#experience"
                  className="inline-flex items-center gap-1 font-sans text-xs font-medium text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                >
                  Experience
                  <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={prefersReducedMotion ? undefined : { opacity: 0 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="hidden lg:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
      >
        <span className="text-[11px] uppercase tracking-widest font-medium">Scroll</span>
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ChevronDown size={16} aria-hidden="true" />
        </motion.div>
      </motion.a>
    </section>
  );
}

