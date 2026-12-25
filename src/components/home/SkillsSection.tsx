"use client";

import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/config";
import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaAws,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiPrisma,
  SiNginx,
  SiPostman,
  SiSocketdotio,
  SiJsonwebtokens,
} from "react-icons/si";
import {
  Cpu,
  KeyRound,
  Layers,
  Lock,
  Radio,
  Shield,
  Webhook,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "HTML5": <FaHtml5 size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "CSS3": <FaCss3Alt size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "JavaScript": <SiJavascript size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "TypeScript": <SiTypescript size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "React.js": <FaReact size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Next.js": <SiNextdotjs size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Tailwind CSS": <SiTailwindcss size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Node.js": <FaNodeJs size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Express.js": <SiExpress size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "REST APIs": <Webhook size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "JWT": <SiJsonwebtokens size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Socket.IO": <SiSocketdotio size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "PostgreSQL": <SiPostgresql size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "MongoDB": <SiMongodb size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Prisma ORM": <SiPrisma size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Docker": <FaDocker size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "AWS": <FaAws size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Nginx": <SiNginx size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Git": <FaGitAlt size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "GitHub": <FaGithub size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Postman": <SiPostman size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Multi-Tenant Architecture": <Layers size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Role-Based Access Control": <KeyRound size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "PostgreSQL Row-Level Security": <Shield size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "API Integration": <Cpu size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Real-Time Communication": <Radio size={16} className="text-foreground shrink-0" aria-hidden="true" />,
  "Application Security": <Lock size={16} className="text-foreground shrink-0" aria-hidden="true" />,
};

export default function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-foreground mb-4">
            Technical <span className="text-muted-foreground">Skills</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg">
            Core technologies, databases, infrastructure tools, and architectural patterns applied in full-stack and enterprise engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.skillCategories.map((group, index) => (
            <motion.div
              key={group.category}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`glass-card rounded-xl p-6 space-y-4 hover:border-foreground/30 transition-colors ${
                index === siteConfig.skillCategories.length - 1 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div className="space-y-1">
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  {group.category}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {group.description}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2.5 pt-1">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs sm:text-sm font-medium text-foreground"
                  >
                    {iconMap[skill]}
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
