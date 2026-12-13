import type { ResumeDocumentProps } from "./resume-document";

export const publicCvData: ResumeDocumentProps = {
  profile: {
    name: "Muhammad Ahmad Hamid",
    title: "Full-Stack Software Engineer | React/Next.js, Node.js, AWS, Payments",
    bio: "Full-stack software engineer with 4 years of experience building web platforms and serverless backends across fintech, healthcare and telecom. Strong in React/Next.js, Node.js and AWS Lambda, with hands-on work in payment integrations (Stripe Connect, Corpay) and Go microservices. Looking for part-time remote contract work.",
    skills: [],
    skillGroups: [
      {
        label: "Frontend",
        skills: [
          "React.js",
          "Next.js",
          "TypeScript",
          "JavaScript (ES6+)",
          "Redux Toolkit",
          "React Query",
          "Vue.js",
          "Tailwind CSS",
          "Ant Design",
        ],
      },
      {
        label: "Backend and data",
        skills: [
          "Node.js",
          "Express.js",
          "Go (microservices)",
          "Python",
          "PHP/Laravel",
          "RESTful APIs",
          "PostgreSQL",
          "MySQL",
          "SQL Server",
          "MongoDB",
          "Firestore",
          "Prisma",
          "Sequelize",
        ],
      },
      {
        label: "Cloud and DevOps",
        skills: [
          "AWS Lambda",
          "Amazon CloudWatch",
          "Docker",
          "GitLab CI",
          "Jest",
          "DeepSource",
          "Git",
        ],
      },
      {
        label: "Integrations",
        skills: [
          "Stripe Connect",
          "Corpay payment gateway",
          "Microsoft Power Platform",
          "C# plugins",
        ],
      },
    ],
    socials: {
      location: "Lahore, Pakistan",
      email: "ahmadhamid3244@gmail.com",
      linkedin: "https://linkedin.com/in/muhammad-ahmad-hamid",
      github: "https://github.com/ahmad5599",
      portfolio: "https://muhammad-ahmad-hamid.netlify.app",
    },
  },
  experiences: [
    {
      position: "MERN Stack Developer",
      company: "Micro Data Tech Solutions (now ARZ Tech)",
      startDate: new Date("2024-11-01T00:00:00.000Z"),
      endDate: new Date("2026-08-01T00:00:00.000Z"),
      description:
        "- Integrated the Corpay payment gateway into a multi-currency banking platform built with Go microservices and Vue.js, enabling non-Euro send and receive alongside existing Euro transfers.\n" +
        "- Built Stripe Connect onboarding and account-linking flows for an event platform, including frontend UI work.\n" +
        "- Maintained serverless AWS Lambda backends for a high-traffic regional telecom chatbot on Web and WhatsApp, using CloudWatch trace-level diagnostics to resolve production errors and keep 99.9% uptime. Built and scaled conversational flows such as VIP Roaming activation.\n" +
        "- Set up an automated testing pipeline with Jest, DeepSource and GitLab CI to raise code quality and test coverage.\n" +
        "- Built admin dashboard components for a cancer scan platform using React, Redux, Styled Components and Ant Design.\n" +
        "- Developed a Chronic Kidney Disease diagnostic app on Microsoft Power Platform with custom C# plugins to automate clinical data flows.\n" +
        "- Worked with QA and clients to resolve complex logic bugs in an event management system built with Laravel and Livewire.",
      technologies: [],
    },
    {
      position: "Software Engineer",
      company: "Cheapoweb LLC",
      startDate: new Date("2024-02-01T00:00:00.000Z"),
      endDate: new Date("2024-08-01T00:00:00.000Z"),
      description:
        "- Built the QabarSafai Flutter mobile app with Firebase for media storage, real-time sync and serverless logic.\n" +
        "- Delivered a charity donation platform (Next.js 13, Firestore, Stripe) and a mortgage consulting platform (Next.js 13, Firebase).",
      technologies: [],
    },
    {
      position: "Freelance Full-Stack Developer (self-employed)",
      company: "",
      startDate: new Date("2023-09-01T00:00:00.000Z"),
      endDate: new Date("2024-01-01T00:00:00.000Z"),
      description:
        "- Delivered a healthcare Revenue Cycle Management web app for a referred client using Next.js 13, Strapi CMS and PostgreSQL.",
      technologies: [],
    },
    {
      position: "Junior Web Developer",
      company: "IT Hobbies",
      startDate: new Date("2022-12-01T00:00:00.000Z"),
      endDate: new Date("2023-08-01T00:00:00.000Z"),
      description:
        "- Built a real-time crypto data platform with Next.js 12 and Ant Design, using IndexedDB caching to cut API calls and speed up page loads.",
      technologies: [],
    },
  ],
  educations: [
    {
      degree: "BSIT",
      institution: "University of the Punjab",
      location: "Lahore",
      startDate: new Date("2019-01-01T00:00:00.000Z"),
      endDate: new Date("2023-01-01T00:00:00.000Z"),
    },
  ],
  certifications: [
    {
      name: "MongoDB Node.js Developer Path",
      issuer: "MongoDB",
      date: new Date("2023-01-01T00:00:00.000Z"),
    },
  ],
  projects: [
    {
      title: "portfolio-ahmad",
      summary:
        "Next.js 15, TypeScript, Prisma and PostgreSQL portfolio with an admin CMS, contact form protection and on-demand CV PDFs.",
      techStack: [],
      githubUrl: "https://github.com/ahmad5599/portfolio-ahmad",
    },
    {
      title: "mysql-mcp-server",
      summary:
        "Model Context Protocol server that lets AI assistants query SQL databases (MySQL, MariaDB, PostgreSQL, SQLite).",
      techStack: [],
      githubUrl: "https://github.com/ahmad5599/mysql-mcp-server",
    },
    {
      title: "project-tree-generator (npm)",
      summary:
        "CLI tool that generates clean directory trees for project documentation.",
      techStack: [],
      githubUrl: "https://github.com/ahmad5599/project-tree-generator",
    },
    {
      title: "Voting App Backend",
      summary:
        "secure REST API with Node.js, Express, MongoDB and JWT authentication.",
      techStack: [],
      githubUrl: "https://github.com/ahmad5599/Voting-Node-App",
    },
  ],
};
