import { CaseStudy } from "@/types";

export const caseStudiesData: CaseStudy[] = [
  {
    id: "cs-1",
    title: "E-Commerce Infrastructure Optimization & Transactional Email System",
    slug: "ecommerce-infrastructure-optimization",
    client: "UK Retail Client (dclmiltd.co.uk)",
    summary: "Architected and deployed a production-grade web platform using Next.js, Cloudflare edge routing, and automated email workflows.",
    problem: "The client needed a scalable, high-performance web presence with zero downtime during peak traffic, reliable customer receipt generation, and seamless Cloudflare edge hosting.",
    solution: "Built a SSR/SSG Next.js platform deployed on Cloudflare. Implemented Resend API for transactional email delivery and optimized asset delivery for high Core Web Vitals performance.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Resend API", "Cloudflare"],
    impact: [
      "Achieved sub-second page loading speed globally",
      "99.9% transactional email delivery rate with zero server overload",
      "Decreased deployment iteration time using modern CI/CD pipelines"
    ],
    image: "/images/case-studies/ecommerce.jpg"
  },
  {
    id: "cs-2",
    title: "ShopNext Admin & Inventory Management System",
    slug: "shopnext-admin-inventory-system",
    client: "Internal / Full-Stack Product",
    summary: "Designed a centralized admin dashboard for managing product inventory, order status updates, and dynamic database querying.",
    problem: "Managing real-time stock levels, handling multi-state orders, and keeping data in sync between client interface and admin dashboard without high server overhead.",
    solution: "Leveraged Node.js & Express API routes connected to MongoDB. Used Redux Toolkit for complex state management on the client side with optimistic UI updates.",
    techStack: ["React", "Redux Toolkit", "Express.js", "MongoDB", "Node.js", "Tailwind CSS"],
    impact: [
      "Streamlined inventory tracking with real-time state updates",
      "Reduced API fetch redundant requests using cached Redux state",
      "Integrated secure authentication middleware for dashboard routes"
    ],
    image: "/images/case-studies/shopnext.jpg"
  }
];