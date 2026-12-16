import { CertificationItem } from "@/types";

export const certificationsData: CertificationItem[] = [
  {
    id: "cert-1",
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development & Modern APIs",
    issuer: "Meta / Coursera",
    issueDate: "2026",
    credentialId: "CERT-FSWD-2026-01",
    imageUrl: "/certifications/fullstack-web.jpg",
    verifyUrl: "https://coursera.org",
    skills: ["React", "Next.js", "Node.js", "REST APIs", "TypeScript"],
    summary:
      "Hands-on certification covering scalable frontend architecture, authentication flows, RESTful services, and production deployment best practices.",
    takeaways: [
      "Built responsive UI architectures with component-driven state management.",
      "Structured modular backend endpoints with validation and error handling.",
      "Applied performance optimization and clean code patterns.",
    ],
  },
  {
    id: "cert-2",
    slug: "database-engineering-mongodb-sql",
    title: "Database Design, Indexing & Cloud Storage",
    issuer: "MongoDB University / Cloud Track",
    issueDate: "2026",
    credentialId: "CERT-DB-2026-02",
    imageUrl: "/certifications/database-cloud.jpg",
    verifyUrl: "https://university.mongodb.com",
    skills: ["MongoDB", "Schema Design", "Indexing", "Cloud Storage"],
    summary:
      "Focused on relational and document data modeling, query optimization, indexing strategies, and reliable cloud persistence.",
    takeaways: [
      "Designed normalized and embedded schemas tailored to read/write patterns.",
      "Reduced query latency using compound indexes and aggregation pipelines.",
      "Implemented secure media/file storage workflows.",
    ],
  },
  {
    id: "cert-3",
    slug: "ui-ux-motion-design-systems",
    title: "UI Systems, Accessibility & Motion Principles",
    issuer: "Design & Frontend Track",
    issueDate: "2025",
    credentialId: "CERT-UI-2025-03",
    imageUrl: "/certifications/ui-motion.jpg",
    verifyUrl: "https://github.com",
    skills: ["Tailwind CSS", "Framer Motion", "UI Hierarchy", "Responsive Design"],
    summary:
      "Practical training on visual hierarchy, contrast ratios, micro-interactions, and smooth motion choreography without hurting usability.",
    takeaways: [
      "Crafted cohesive light/dark contrast surfaces with clear typographic scale.",
      "Used spring and viewport transitions for natural spatial feedback.",
      "Ensured mobile-first ergonomics across viewports.",
    ],
  },
];
