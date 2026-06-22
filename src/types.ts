export interface EmployeeData {
  id: string;
  name: string;
  department: 'Operations' | 'HR' | 'Accounts' | 'IT';
  baseSalary: number;
  allowance: number;
  deductions: number;
  netSalary: number;
  performanceScore: number; // 0 to 100
  attendanceRate: number; // 0 to 100
}

export interface SQLQuery {
  id: string;
  label: string;
  description: string;
  sql: string;
  category: 'Filtering' | 'Aggregation' | 'Joins';
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
}

export interface CertificationItem {
  name: string;
  year: number;
  issuer: string;
}

export type PageId = 'home' | 'about' | 'blog' | 'contact';

export interface Author {
  name: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  publishedDate: string;
  author: Author;
  isFeatured: boolean;
  image?: string;
  content: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  problem: string;
  tools: string[];
  insights: string[];
  githubUrl: string;
  isFeatured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  bullets: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year?: string | number;
}
