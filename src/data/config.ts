export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  employmentType: string;
  location?: string;
  duration: string;
  overview: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface ProjectTechnicalGroup {
  group: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  type: string;
  context: string;
  overview: string;
  modules?: string[];
  technicalContributions?: ProjectTechnicalGroup[];
  contributions?: string[];
  highlights?: ProjectHighlight[];
  tech: string[];
  isPrivateEnterprise: boolean;
  diagramType: "assetone" | "vsms";
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  description: string;
}

export interface EngineeringHighlight {
  title: string;
  summary: string;
  points: string[];
  iconName: "shield" | "radio" | "server" | "container" | "layers";
}

export interface SiteConfig {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  supportingText: string;
  location: string;
  email: string;
  aboutParagraphs: string[];
  focusAreas: string[];
  socials: SocialLinks;
  experience: ExperienceItem[];
  projects: Project[];
  skillCategories: SkillCategory[];
  education: EducationItem[];
  engineeringHighlights: EngineeringHighlight[];
}

export const siteConfig: SiteConfig = {
  name: "Muhammed Jaseer VP",
  shortName: "Jaseer",
  role: "Full Stack Software Developer",
  tagline:
    "I build scalable web applications and enterprise software solutions, specializing in full-stack development, multi-tenant architecture, database systems and real-time integrations.",
  supportingText:
    "Turning complex business requirements into reliable, secure and scalable software.",
  location: "Kerala, India",
  email: "muhammedjaseer595@gmail.com",
  aboutParagraphs: [
    "I am a Full Stack Software Developer focused on building scalable and maintainable software applications.",
    "My development experience includes working on enterprise platforms, database-driven systems, multi-tenant architectures, API integrations and real-time communication.",
    "Currently working at Nesa Software Pvt Ltd, where I contribute to enterprise application development, asset management solutions, RFID integrations, backend systems and application security.",
    "I enjoy solving complex engineering problems and building software that supports real business operations.",
  ],
  focusAreas: [
    "Full Stack Development",
    "Enterprise Applications",
    "Database Architecture",
    "Multi-Tenant Security",
    "Real-Time Systems",
    "Production Deployment",
  ],
  socials: {
    github: "https://github.com/jaseervp",
    linkedin: "https://www.linkedin.com/in/muhammad-jaseer-vp/",
    email: "mailto:muhammedjaseer595@gmail.com",
  },
  experience: [
    {
      company: "Nesa Software Pvt Ltd",
      role: "Software Developer",
      employmentType: "Full-time",
      location: "Infopark, Kochi, Kerala",
      duration: "July 2026 – Present",
      overview:
        "Contributing to enterprise software development across frontend, backend, database architecture, real-time RFID integration, multi-tenant security, and production infrastructure.",
      responsibilities: [
        "Develop and maintain enterprise software applications with scalable frontend and backend modules.",
        "Design and integrate REST APIs and database-driven workflows using PostgreSQL and Prisma ORM.",
        "Contribute to multi-tenant architecture, tenant-level data isolation, Role-Based Access Control (RBAC), and PostgreSQL Row-Level Security (RLS).",
        "Implement real-time communication with Socket.IO, RFID tracking and gate integration, and reliable event processing via PostgreSQL Durable Outbox.",
        "Support asset lifecycle functionality, license activation and verification workflows, Docker-based deployment, Nginx configuration, AWS infrastructure, and production troubleshooting.",
      ],
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Prisma ORM",
        "Socket.IO",
        "Docker",
        "AWS",
        "Nginx",
      ],
    },
    {
      company: "Future By Catalyst",
      role: "Full Stack Developer Intern (MERN)",
      employmentType: "Internship",
      duration: "August 2025 – June 2026",
      overview:
        "Worked on full-stack MERN application modules, gaining practical experience across frontend UI, backend REST APIs, database operations, and team engineering workflows.",
      responsibilities: [
        "Developed responsive frontend application features using React.",
        "Implemented backend services and REST API endpoints using Node.js and Express.js.",
        "Worked with MongoDB for application data modeling and persistence.",
        "Integrated frontend and backend modules across full-stack workflows.",
        "Strengthened practical engineering habits around version control, debugging, and iterative delivery.",
      ],
      technologies: [
        "React.js",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
      ],
    },
  ],
  projects: [
    {
      id: "assetone",
      title: "AssetOne – Asset Management Platform",
      category: "Enterprise Asset Management System",
      type: "Enterprise SaaS Application",
      context: "Developed as part of professional software development work at Nesa Software Pvt Ltd.",
      overview:
        "AssetOne is an enterprise asset management platform designed to manage organizational assets, lifecycle workflows, maintenance, reservations, tickets, auditing, and real-time RFID-backed asset tracking.",
      modules: [
        "Asset Management",
        "Ticket Management",
        "Asset Reservations",
        "Maintenance Management",
        "Asset Audits",
        "Customer Management",
        "Site Management",
        "Department Management",
        "Role and Permission Management",
        "Reporting and Export",
      ],
      technicalContributions: [
        {
          group: "Frontend",
          items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Material UI"],
        },
        {
          group: "Backend & Real-Time",
          items: ["Node.js", "Express.js", "REST APIs", "Socket.IO"],
        },
        {
          group: "Database & Architecture",
          items: [
            "PostgreSQL",
            "Prisma ORM",
            "Multi-Tenant Architecture",
            "RBAC & PostgreSQL RLS",
            "Context Propagation",
          ],
        },
        {
          group: "RFID, Licensing & Infra",
          items: [
            "RFID Gate Communication",
            "PostgreSQL Durable Outbox",
            "License Activation & Verification",
            "Docker, AWS & Nginx",
          ],
        },
      ],
      highlights: [
        {
          title: "1. Multi-Tenant Security",
          description:
            "Contributed to tenant-level data isolation combining Role-Based Access Control (RBAC), request context propagation, and PostgreSQL Row-Level Security (RLS) for defense-in-depth.",
        },
        {
          title: "2. RFID Real-Time Tracking",
          description:
            "Integrated RFID gate communication with Socket.IO event handling, heartbeat monitoring, and message acknowledgement to surface real-time asset movements.",
        },
        {
          title: "3. Reliable Event Processing",
          description:
            "Implemented PostgreSQL Durable Outbox patterns covering message state transitions, atomic event claiming, and retry handling to prevent lost events.",
        },
        {
          title: "4. Asset Lifecycle Management",
          description:
            "Built and supported end-to-end modules across asset records, maintenance schedules, reservations, support tickets, audits, and reporting/export workflows.",
        },
        {
          title: "5. Production Deployment",
          description:
            "Supported Docker-based containerization, Nginx reverse-proxy configuration, AWS server setup, license verification, and production issue troubleshooting.",
        },
      ],
      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Material UI",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Prisma ORM",
        "Socket.IO",
        "PostgreSQL RLS",
        "Docker",
        "AWS",
        "Nginx",
      ],
      isPrivateEnterprise: true,
      diagramType: "assetone",
    },
    {
      id: "vsms",
      title: "VSMS",
      category: "Enterprise Software / RFID & Licensing Integration",
      type: "Enterprise Integration System",
      context: "Developed and supported as part of professional enterprise software engineering work.",
      overview:
        "Enterprise software contributions focused on RFID hardware workflows, asset-to-tag mapping, licensing integration, and production application support for Muthoot Finance.",
      contributions: [
        "Muthoot Finance application support and operational issue resolution.",
        "RFID tag printing integration for physical asset identification workflows.",
        "RFID tag-to-asset mapping across tracking and registration records.",
        "License activation and verification integration.",
        "Frontend and backend integration across supported workflow modules.",
      ],
      tech: [
        "RFID Tag Printing",
        "RFID Tag-to-Asset Mapping",
        "License Activation Integration",
        "Frontend & Backend Integration",
        "Enterprise Application Support",
      ],
      isPrivateEnterprise: true,
      diagramType: "vsms",
    },
  ],
  skillCategories: [
    {
      category: "Frontend Development",
      description: "Component architecture, responsive interfaces, and type-safe client applications.",
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
        "Tailwind CSS",
      ],
    },
    {
      category: "Backend Development",
      description: "API design, authentication flows, business logic, and real-time event transport.",
      skills: ["Node.js", "Express.js", "REST APIs", "JWT", "Socket.IO"],
    },
    {
      category: "Database and ORM",
      description: "Relational and document modeling, migrations, and query optimization.",
      skills: ["PostgreSQL", "MongoDB", "Prisma ORM"],
    },
    {
      category: "DevOps and Development Tools",
      description: "Containerized deployments, reverse proxies, cloud hosting, and API testing.",
      skills: ["Docker", "AWS", "Nginx", "Git", "GitHub", "Postman"],
    },
    {
      category: "Architecture and Engineering",
      description: "Enterprise isolation, access control, reliable messaging, and system security.",
      skills: [
        "Multi-Tenant Architecture",
        "Role-Based Access Control",
        "PostgreSQL Row-Level Security",
        "API Integration",
        "Real-Time Communication",
        "Application Security",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Calicut",
      duration: "2022 – 2025",
      description:
        "Built a core academic foundation in computer science principles, programming fundamentals, data management, and software development practices.",
    },
  ],
  engineeringHighlights: [
    {
      title: "Enterprise Multi-Tenant Security",
      summary:
        "Designing isolated multi-organization SaaS environments with layered access enforcement.",
      points: [
        "Tenant-level isolation",
        "PostgreSQL Row-Level Security (RLS)",
        "Role-Based Access Control (RBAC)",
        "Defense-in-depth security",
      ],
      iconName: "shield",
    },
    {
      title: "Reliable RFID Event Processing",
      summary:
        "Ensuring hardware gate signals and real-time status updates remain consistent under load.",
      points: [
        "Socket.IO real-time transport",
        "RFID gate communication",
        "Heartbeat monitoring",
        "PostgreSQL Durable Outbox",
      ],
      iconName: "radio",
    },
    {
      title: "Enterprise Backend Development",
      summary:
        "Implementing maintainable service layers and strongly typed relational data access.",
      points: [
        "REST API development",
        "PostgreSQL schema design",
        "Prisma ORM data access",
        "Business logic implementation",
      ],
      iconName: "server",
    },
    {
      title: "Production Infrastructure",
      summary:
        "Packaging and operating enterprise web applications in containerized production setups.",
      points: [
        "Docker containerization",
        "AWS cloud environment",
        "Nginx reverse proxy",
        "Deployment & troubleshooting",
      ],
      iconName: "container",
    },
    {
      title: "Full Stack Product Development",
      summary:
        "Connecting modern React/Next.js interfaces cleanly with backend APIs and data modules.",
      points: [
        "React & Next.js",
        "TypeScript end-to-end",
        "Backend API integrations",
        "Database-driven modules",
      ],
      iconName: "layers",
    },
  ],
};
