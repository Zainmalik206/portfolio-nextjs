import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    id: "1",
    title: "DC LMI LTD Storefront",
    slug: "dc-lmi-ltd-storefront",
    description:
      "Multi-category e-commerce platform built with Next.js, TypeScript, and Cloudflare DNS, featuring automated transactional emails via Resend API and smooth checkout workflows.",
    image: "/images/dcl.jpg",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Resend API", "Cloudflare"],
    githubUrl: "https://github.com/Zainmalik206",
    liveUrl: "https://dclmiltd.co.uk",
    status: "Live",
    featured: true,
  },
  {
    id: "2",
    title: "Veloop Rewards Web Dashboard",
    slug: "veloop-rewards-dashboard",
    description:
      "Interactive rewards and wallet dashboard featuring WatchAds and Wallet modules, real-time currency conversion, withdrawal flows, and crisp UI animations.",
    image: "/images/vel.jpg",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/Zainmalik206",
    liveUrl: "https://veloop-rewards.vercel.app/",
    status: "Live",
    featured: true,
  },
  {
    id: "3",
    title: "ShopNext E-Commerce Platform",
    slug: "shopnext-ecommerce",
    description:
      "Full-stack e-commerce platform with a real-time admin dashboard, point-of-sale analytics charts, role-based access control, and Redux Toolkit state management.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    tags: ["React", "Redux Toolkit", "Express.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/Zainmalik206",
    status: "In Progress",
    featured: true,
  },
  {
    id: "4",
    title: "Cloud File Vault",
    slug: "cloud-file-vault",
    description:
      "Secure cloud file-storage application built with Node.js, Express, and MongoDB using AWS S3 presigned URLs for direct uploads and structured file management.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80",
    tags: ["Node.js", "Express.js", "MongoDB", "AWS S3", "TypeScript"],
    githubUrl: "https://github.com/Zainmalik206",
    status: "In Progress",
    featured: false,
  },
];
