import { EmployeeData, ExperienceItem, CertificationItem } from '../types';

export const PERSONAL_INFO = {
  name: "RAJESH SHARMA",
  title: "Senior MIS Analyst & Excel / SQL Specialist",
  tagline: "11+ Years of Excellence in Data Management & Report Automation",
  location: "Delhi, India",
  phone: "+91 7503207609",
  email: "r.u.rajsharmaa@gmail.com",
  linkedin: "https://www.linkedin.com", // Generic link since exact wasn't provided, we can style beautifully
  summary: "MIS Analyst with 11+ years of experience in MIS Reporting, Data Management, Salary Processing, Advanced Excel, and SQL. Experienced in preparing management reports, data validation, report automation, and business analysis. Strong ability to manage large datasets, improve reporting accuracy, and support data-driven decision-making.",
  achievementText: "Certificate of Recognition for achieving above 90% operational performance during Jan–Mar 2025."
};

// Technical Skills breakdown
export const SKILLS_CATEGORIES = [
  {
    category: "Advanced Excel",
    score: 95,
    description: "Expert level spreadsheet architecture, lookup mechanics, and process optimization.",
    skillsList: [
      "XLOOKUP / VLOOKUP / HLOOKUP",
      "INDEX & MATCH (Multi-criteria)",
      "Pivot Tables & Dynamic Charts",
      "Data Validation & Conditional Formatting",
      "COUNTIF / SUMIF Suite",
      "Data Cleaning & Reconciliation",
      "MIS Reporting Automation",
    ]
  },
  {
    category: "SQL (Database Systems)",
    score: 88,
    description: "Relational database structures, advanced grouping, subqueries, and operational reporting.",
    skillsList: [
      "SELECT, WHERE, ORDER BY",
      "JOINS (INNER, LEFT, RIGHT)",
      "GROUP BY & HAVING clauses",
      "Subqueries & CTEs",
      "Aggregate Functions (Count, Sum, Avg)",
      "Data Filtering & Query Optimization",
      "Complex Reporting Queries",
    ]
  },
  {
    category: "Operational & Management Capabilities",
    score: 92,
    description: "Cross-functional planning, payroll auditing, and analytical business reporting.",
    skillsList: [
      "Management Reporting (MIS)",
      "Salary Processing & Auditing",
      "Data Validation & Quality Checks",
      "Report Automation & Workflows",
      "Team Coordination & HR Ops Sync",
      "Operational Billing & Metrics",
      "Management In-sights Presentation"
    ]
  }
];

// Experience
export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Absolute Security and Allied Services Pvt. Ltd.",
    role: "MIS Analyst",
    period: "Jan 2016 – Jul 2025 (9 Years 7 Months)",
    highlights: [
      "Prepared daily, weekly, and monthly MIS reports for management review to support data-driven strategic decisions.",
      "Generated error-free payroll/salary reports representing thousands of man-hours using Advanced Excel formulas and automated workflow formats.",
      "Maintained and validated extremely large datasets, ensuring absolute data integrity, accuracy, and operational alignment.",
      "Performed structural data cleaning, complex bank reconciliation records, and customized reporting activities.",
      "Coordinated extensively with Human Resources, Operations, and Accounts teams to customize cross-functional reporting layouts.",
      "Managed telecommunication bill logs, expenses audit reports, and operational MIS dashboards.",
      "Improved historical reporting efficiency and minimized human error through advanced Excel template automation and file structure optimization.",
      "Presented streamlined analytical charts and business health insights directly to core management teams."
    ]
  }
];

// Education
export const EDUCATION = [
  {
    institution: "Himalayan Garhwal University",
    degree: "Bachelor of Arts"
  }
];

// Certifications
export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "Advanced Excel Certification",
    year: 2024,
    issuer: "Professional Training Academy"
  },
  {
    name: "SQL (Structured Query Language) Certification",
    year: 2024,
    issuer: "Database Specialists Institute"
  }
];

// Clean synthetic database for the interactive MIS Sandbox
export const MOCK_EMPLOYEE_DB: EmployeeData[] = [
  { id: "EMP101", name: "Aarav Mehta", department: "Operations", baseSalary: 45000, allowance: 8000, deductions: 3500, netSalary: 49500, performanceScore: 92, attendanceRate: 98 },
  { id: "EMP102", name: "Priya Sharma", department: "HR", baseSalary: 42000, allowance: 5000, deductions: 2500, netSalary: 44500, performanceScore: 88, attendanceRate: 95 },
  { id: "EMP103", name: "Rohan Das", department: "Accounts", baseSalary: 48000, allowance: 6000, deductions: 3000, netSalary: 51000, performanceScore: 91, attendanceRate: 97 },
  { id: "EMP104", name: "Sneha Patel", department: "IT", baseSalary: 55000, allowance: 10000, deductions: 4500, netSalary: 60500, performanceScore: 94, attendanceRate: 96 },
  { id: "EMP105", name: "Vikram Singh", department: "Operations", baseSalary: 40000, allowance: 7500, deductions: 3200, netSalary: 44300, performanceScore: 85, attendanceRate: 92 },
  { id: "EMP106", name: "Ananya Nair", department: "Operations", baseSalary: 46000, allowance: 8200, deductions: 3600, netSalary: 50600, performanceScore: 95, attendanceRate: 99 },
  { id: "EMP107", name: "Kabir Malhotra", department: "Accounts", baseSalary: 50000, allowance: 6500, deductions: 3100, netSalary: 53400, performanceScore: 89, attendanceRate: 94 },
  { id: "EMP108", name: "Neha Gupta", department: "HR", baseSalary: 41000, allowance: 5200, deductions: 2400, netSalary: 43800, performanceScore: 83, attendanceRate: 91 }
];
