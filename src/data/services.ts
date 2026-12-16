import { Service } from "@/types";

export const servicesData: Service[] = [
  {
    id: "full-stack",
    title: "Full-Stack Web Development",
    description:
      "End-to-end web applications built using Next.js or React frontend and Node.js/Express backend with MongoDB database integration.",
    iconName: "Code",
    deliverables: [
      "Custom Server-Side Rendered (SSR) & Static Apps",
      "Robust REST APIs & Middleware Architecture",
      "MongoDB Schema Design & Data Management",
      "Authentication & Authorization Setup",
    ],
  },
  {
    id: "frontend-engineering",
    title: "Frontend Engineering & UI Translation",
    description:
      "Converting modern Figma layouts into responsive, accessible, and fast web pages using Tailwind CSS and React.",
    iconName: "Layout",
    deliverables: [
      "Pixel-perfect responsive design across all devices",
      "Interactive state management via Redux Toolkit / React Context",
      "Performance optimization & Core Web Vitals tuning",
      "Clean TypeScript integration",
    ],
  },
  {
    id: "api-integration",
    title: "API Development & Deployment Pipelines",
    description:
      "Setting up continuous delivery pipelines and integrating external third-party tools like email APIs and payment gateways.",
    iconName: "Server",
    deliverables: [
      "Transactional Email integration (Resend / SendGrid)",
      "Vercel, Cloudflare, & Render deployment configuration",
      "Environment variable management & domain routing",
      "Third-party REST API consuming & error handling",
    ],
  },
];
