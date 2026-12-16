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
  slug?: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  image?: string; // e.g. "/images/certifications/mern-cert.jpg"
  verifyUrl?: string;
}

export interface CaseStudy {
  id: string;
  slug?: string;
  title: string;
  subtitle?: string;
  client?: string;
  organization?: string;
  category?: string;
  role?: string;
  duration?: string;
  summary?: string;
  description?: string;
  problem?: string;
  challenge?: string;
  solution?: string;
  architecture?: string;
  impact?: string | string[];
  results?: string[];
  outcomes?: string[];
  highlights?: string[];
  metrics?: string[];
  stack?: string[];
  tech?: string[];
  techStack?: string[];
  tags?: string[];
  link?: string;
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

export interface CertificationItem {
  id?: string;
  slug?: string;
  title: string;
  issuer: string;
  date?: string;
  issueDate?: string;
  summary?: string;
  description?: string;
  takeaways?: string[];
  credentialId?: string;
  credentialNumber?: string;
  image?: string;
  imageUrl?: string;
  issuerLogo?: string;
  verifyUrl?: string;
  credentialUrl?: string;
  skills?: string[];
}



export interface SkillItem {
  name: string;
  level?: number;
  category?: string;
}
