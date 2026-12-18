/**
 * ---------------------------------------------------------------
 *  PORTFOLIO CONTENT
 *  All personal content for the site lives here so it can be edited
 *  without touching layout code. Work experience lives in
 *  ./experience.ts.
 * ---------------------------------------------------------------
 */
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Box,
  Cloud,
  Container,
  Cpu,
  FileCode,
  GitBranch,
  Github,
  Linkedin,
  Lock,
  Mail,
  Monitor,
  Shield,
  Workflow,
} from "lucide-react";

export const profile = {
  name: "Syed Talha Hussain",
  role: "DevOps Engineer",
  email: "syedtalha71x@gmail.com",
  github: "https://github.com/SyedTalha71x",
  linkedin: "https://linkedin.com/in/syed-talha-hussain-93b490253/",
  intro:
    "Bridging the gap between development and operations. I architect resilient cloud infrastructure, automate deployments, and build scalable systems that teams depend on.",
};

/** Cycled in the hero, typed out one after another. */
export const heroRoles = [
  "Automating Infrastructure",
  "Building CI/CD Pipelines",
  "Scaling Cloud Systems",
  "Containerizing Applications",
  "Infrastructure as Code",
];

/* ----------------------------- About ----------------------------- */

export const about = {
  heading: "From backend to DevOps",
  /** The first paragraph is shown large and lights up as you scroll. */
  lede:
    "My journey into tech started as a Backend Developer, where I spent 1.5 years building and maintaining distributed systems from high-frequency trading platforms to real-time broadcasting systems.",
  paragraphs: [
    "Working on these large-scale applications gave me a deep appreciation for system architecture, but also opened my eyes to the challenges of deployment, scalability, and infrastructure management.",
    "That's when I discovered my true passion: DevOps and Cloud Computing. The idea of automating infrastructure, ensuring zero-downtime deployments, and building systems that could scale effortlessly fascinated me. I dove deep into AWS, containerization, and CI/CD pipelines, and haven't looked back since.",
    "Today, I'm strategically strengthening my expertise in modern DevOps practices, mastering infrastructure as code, Kubernetes orchestration, and building robust CI/CD strategies. My backend background gives me a unique edge: I don't just deploy infrastructure, I understand the applications running on it. I'm on a mission to become a well-rounded DevOps engineer who can bridge the gap between development and operations seamlessly.",
  ],
};

export type Highlight = { icon: LucideIcon; label: string; desc: string };

export const highlights: Highlight[] = [
  { icon: Workflow, label: "Distributed Systems", desc: "Trading platforms & broadcasting systems" },
  { icon: Cloud, label: "Cloud Infrastructure", desc: "AWS-native architecture" },
  { icon: GitBranch, label: "CI/CD Automation", desc: "End-to-end pipelines" },
  { icon: Cpu, label: "Container Orchestration", desc: "Docker & Kubernetes" },
];

/** Figures taken directly from the About text and project write-ups. */
export const stats = [
  { value: 1.5, decimals: 1, suffix: " yrs", label: "Building backend & distributed systems" },
  { value: 4, decimals: 0, suffix: "", label: "Production-grade infrastructure projects" },
  { value: 107, decimals: 0, suffix: "+", label: "AWS resources in a single Terraform stack" },
  { value: 3, decimals: 0, suffix: " min", prefix: "<", label: "Cross-region failover (RTO)" },
];

/* --------------------------- Tech stack --------------------------- */

export type StackCategory = { title: string; icon: LucideIcon; tools: string[] };

export const stack: StackCategory[] = [
  { title: "Cloud", icon: Cloud, tools: ["AWS EC2", "S3", "RDS", "VPC", "IAM", "Route 53", "ECS", "EKS"] },
  { title: "Containers", icon: Container, tools: ["Docker", "Kubernetes", "Helm", "Docker Compose"] },
  { title: "CI/CD", icon: GitBranch, tools: ["GitHub Actions", "Jenkins", "ArgoCD"] },
  { title: "Infrastructure as Code", icon: FileCode, tools: ["Terraform", "CloudFormation"] },
  { title: "Monitoring", icon: Activity, tools: ["Prometheus", "Grafana", "ELK Stack", "CloudWatch"] },
  { title: "OS & Networking", icon: Monitor, tools: ["Linux", "Bash", "Nginx", "TCP/IP", "DNS", "SSH"] },
];

/* ---------------------------- Projects ---------------------------- */

export type Project = {
  title: string;
  desc: string;
  features: string[];
  tech: string[];
  github: string;
  icon: LucideIcon;
  /** Two accent colours used for this project's visual + hover border. */
  colors: [string, string];
  badge?: string;
  metrics?: string[];
};

export const projects: Project[] = [
  {
    title: "Multi-Region Disaster Recovery System",
    desc: "Designed and implemented a highly available, fault-tolerant DR solution across two AWS regions (us-east-1 primary, ap-south-1 secondary) using Infrastructure as Code. Achieved RPO of <1 minute and RTO of <3 minutes with automated failover capabilities.",
    features: [
      "Active-Passive Architecture with Cross-Region RDS replication",
      "Cloudflare DNS health checks for zero-downtime failover",
      "Complete Terraform automation (107+ resources)",
      "Multi-AZ deployment in each region",
    ],
    tech: ["AWS", "Terraform", "RDS", "Cloudflare", "MySQL"],
    github: "https://github.com/SyedTalha71x/disaster-recovery-system-aws",
    icon: Shield,
    colors: ["#fb7185", "#f59e0b"],
    metrics: ["RPO <1min", "RTO <3min", "107 resources"],
  },
  {
    title: "Security-Hardened CI/CD Infrastructure",
    desc: "Production-grade, security-first infrastructure on AWS Free Tier with automated security scanning in every pipeline run. Features VPC isolation, WAF protection, and 5-layer threat detection replacing GuardDuty with zero-cost CloudWatch alarms.",
    features: [
      "VPC with public/private subnets, Bastion host & NAT Gateway",
      "WAF with AWS Managed Rules (SQLi, XSS, Known Bad Inputs)",
      "CI/CD pipeline with Trivy, SonarQube & OWASP ZAP gates",
      "CloudTrail + CloudWatch alarms for runtime threat detection",
    ],
    tech: ["AWS", "Terraform", "GitHub Actions", "Trivy", "SonarQube", "OWASP ZAP", "Node.js"],
    github: "https://github.com/SyedTalha71x/Security-Hardened-CICD-Infrastructure-AWS",
    icon: Lock,
    colors: ["#22d3ee", "#6e8bff"],
    badge: "Security",
    metrics: ["3 Security Gates", "5 Compliance Rules", "Free Tier"],
  },
  {
    title: "Production EKS DevOps Pipeline",
    desc: "Production-ready cloud-native application with complete GitOps implementation. Deployed MERN stack on AWS EKS with comprehensive DevOps practices and automated workflows.",
    features: [
      "GitOps with Argo CD for automated deployments",
      "Helm charts for Kubernetes package management",
      "AWS EKS cluster with ECR integration",
      "ALB Ingress Controller for traffic management",
    ],
    tech: ["Kubernetes", "ArgoCD", "Helm", "AWS EKS", "Terraform", "MERN"],
    github: "https://github.com/SyedTalha71x/production-eks-devops-pipeline",
    icon: Box,
    colors: ["#2dd4bf", "#38bdf8"],
  },
  {
    title: "Production Node.js AWS Infrastructure",
    desc: "Production-grade full-stack application (React + Node.js + PostgreSQL) deployed on AWS ECS Fargate with complete Infrastructure as Code and automated CI/CD pipeline.",
    features: [
      "Complete IaC with Terraform for AWS infrastructure",
      "Jenkins CI/CD pipeline with automated builds",
      "Self-hosted PostgreSQL on EC2 in private subnet",
      "CloudWatch & Grafana monitoring with auto-scaling",
    ],
    tech: ["AWS ECS", "Terraform", "Jenkins", "Docker", "PostgreSQL", "React"],
    github: "https://github.com/SyedTalha71x/production-nodejs-aws-infrastructure",
    icon: Cloud,
    colors: ["#a78bfa", "#f472b6"],
  },
];

/* ----------------------------- Contact ---------------------------- */

export type ContactLink = { icon: LucideIcon; label: string; value: string; href: string };

export const contactLinks: ContactLink[] = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Github, label: "GitHub", value: "github.com/SyedTalha71x", href: profile.github },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/syed-talha-hussain", href: profile.linkedin },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#techstack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];
