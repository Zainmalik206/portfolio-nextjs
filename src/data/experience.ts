import { Experience, Education, Certification } from "@/types";

export const experiencesData: Experience[] = [
  {
    role: "Software Development Engineer (Virtual Intern)",
    company: "Upzenix Technologies",
    period: "June 2026 – Present",
    location: "Remote",
    description: [
      "Assisting in building scalable full-stack web applications using Next.js, React, and Node.js.",
      "Collaborating on RESTful API design, database schemas, and frontend performance optimizations.",
      "Writing modular TypeScript components following modern development patterns.",
    ],
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
  {
    role: "Full-Stack Web Developer & Mentor",
    company: "Freelance & Coaching",
    period: "2025 – Present",
    location: "Lahore, Pakistan",
    description: [
      "Engineered production-grade web applications for local and international clients.",
      "Mentored junior developers in core JavaScript, React, Node.js, and Express architecture.",
      "Integrated automated transactional emails, Cloudflare deployments, and state management solutions.",
    ],
    skills: [
      "MERN Stack",
      "Tailwind CSS",
      "Redux Toolkit",
      "Cloudflare",
      "Resend API",
    ],
  },
];

export const educationData: Education[] = [
  {
    institution: "University of Engineering and Technology (UET) Lahore",
    degree: "Bachelor of Science in Artificial Intelligence (BSAI)",
    period: "2026 – 2029",
    details: [
      "Core Coursework: Data Structures & Algorithms, Object-Oriented Programming, Discrete Mathematics, C Programming.",
      "Engaged in technical presentations on discrete math topics and software engineering principles.",
    ],
  },
  {
    institution: "Punjab Group of Colleges (PGC)",
    degree: "Intermediate in Computer Science (ICS)",
    period: "2022 – 2024",
    details: [
      "Focused on foundational Computer Science, Mathematics, and Physics concepts.",
    ],
  },
];

export const certificationsData: Certification[] = [
  {
    id: "cert-mern",
    title: "Full-Stack MERN Web Development Certificate",
    issuer: "Full-Stack Web Development",
    date: "2025",
    credentialId: "MERN-DEV-2025",
    image: "/images/mern.jpeg",
    verifyUrl: "https://github.com/Zainmalik206",
  },
  {
    id: "cert-veloop",
    title: "Full Stack Development Internship Certificate",
    issuer: "Veloop Rewards",
    date: "2026",
    credentialId: "VELOOP-INT-2026",
    image: "/images/veloop.jpg",
    verifyUrl: "https://github.com/Zainmalik206",
  },
  {
    id: "cert-recom",
    title: "Letter of Recommendation",
    issuer: "Internship / Project Leadership",
    date: "2026",
    credentialId: "LOR-2026",
    image: "/images/recom.jpg",
    verifyUrl: "https://github.com/Zainmalik206",
  },
];
