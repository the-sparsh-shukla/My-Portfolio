export interface Experience {
  company: string;
  role: string;
  period: string;
  description?: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
}

export interface Certification {
  name: string;
  issuer?: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedin: string;
  github?: string;
  twitter?: string;
  leetcode?: string;
  instagram?: string;
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
}
