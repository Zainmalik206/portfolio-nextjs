export interface Project {
  id: string;
  _id?: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: "Code" | "Layout" | "Server" | string;
  deliverables: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  skills: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  details: string[];
}

export interface Certification {
  id?: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  image?: string; // e.g. "/images/certifications/mern-cert.jpg"
  verifyUrl?: string;
}

export interface Project {
  id: string;
  _id?: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  status?: "Live" | "In Progress" | string;
  featured?: boolean;
}
export interface CaseStudy {
  id: string;
  title: string;
  summary?: string;
  description?: string;
  stack?: string[];
  tech?: string[];
  link?: string;
  githubUrl?: string;
  image?: string;
}

export interface CertificationItem {
  id?: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  image?: string;
  verifyUrl?: string;
}

export interface SkillItem {
  name: string;
  level?: number;
  category?: string;
}
