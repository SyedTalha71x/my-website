/**
 * =====================================================================
 *  WORK EXPERIENCE DATA
 * =====================================================================
 *  Everything in the Work Experience section renders from this file.
 *
 *  ▸ To ADD a role:    copy the template near the bottom of the
 *                      `experiences` array (search for
 *                      "[ADD YOUR UPDATED WORK EXPERIENCE HERE]"),
 *                      uncomment it and fill it in.
 *  ▸ To EDIT a role:   change the fields of that object.
 *  ▸ To REMOVE a role: delete its object from the array.
 *
 *  Order = display order (put the most recent role first).
 *  Optional fields that you leave out are simply not shown.
 *
 *  When your real entries are in, set SHOW_EXPERIENCE_PLACEHOLDER to
 *  false (below) to hide the on-page placeholder card.
 * =====================================================================
 */

export type ExperienceEntry = {
  /** Company Name */
  company: string;
  /** Job Title / Position */
  role: string;
  /** Employment Type, e.g. "Full-time", "Contract", "Internship" */
  employmentType?: string;
  /** Duration, e.g. "Jan 2025 — Present" */
  duration: string;
  /** Location, e.g. "Islamabad" or "Remote" */
  location?: string;
  /** Description: one or two sentences about the role */
  description?: string;
  /** Key Responsibilities / achievements (one bullet per string) */
  responsibilities: string[];
  /** Technologies / Skills */
  technologies?: string[];
  /** Optional headline numbers shown under the role */
  metrics?: { label: string; value: string }[];
};

/** Show the "add your updated experience" template card at the end of the timeline. */
export const SHOW_EXPERIENCE_PLACEHOLDER = true;

export const experiences: ExperienceEntry[] = [
  {
    company: "Duseca Software",
    role: "DevOps Engineer",
    duration: "Jan 2025 — Present",
    location: "Islamabad",
    responsibilities: [
      "Configured Nginx as reverse proxy and managed SSL/TLS certificates for production servers",
      "Managed Linux servers using cron jobs for automated log rotation and S3 archiving, eliminating storage overflow and ensuring backup compliance",
      "Wrote Terraform scripts to provision cloud infrastructure on AWS, reducing manual effort by 60%",
      "Automated CI/CD pipelines using GitHub Actions, reducing deployment time by 40%",
    ],
    technologies: ["Nginx", "Linux", "AWS", "S3", "Terraform", "GitHub Actions"],
    metrics: [
      { label: "Manual effort reduced", value: "60%" },
      { label: "Deployment time reduced", value: "40%" },
    ],
  },
  {
    company: "Tesseract Innovations",
    role: "Software Engineer - Backend",
    duration: "Jul 2024 — Aug 2025",
    location: "Karachi",
    responsibilities: [
      "Built real-time broadcasting system using Node.js, Redis Pub/Sub & WebSockets, reducing latency by 22ms for 10K+ concurrent users",
      "Containerized microservices with Docker & Docker Compose, achieving 40% fewer environment bugs",
      "Provisioned cloud infrastructure across 2 availability zones using Terraform, enabling auto-failover and 99.5% uptime",
      "Implemented Redis caching for PostgreSQL/MySQL queries, reducing response time by 40%",
      "Configured CI/CD pipeline with GitHub Actions for Docker builds, testing, and AWS EC2 deployments",
    ],
    technologies: ["Node.js", "Redis", "WebSockets", "Docker", "Terraform", "PostgreSQL", "MySQL", "GitHub Actions", "AWS EC2"],
    metrics: [
      { label: "Latency", value: "22ms" },
      { label: "Uptime", value: "99.5%" },
      { label: "Response time", value: "40%" },
      { label: "Bugs reduced", value: "40%" },
    ],
  },

  // ===================================================================
  // [ADD YOUR UPDATED WORK EXPERIENCE HERE]
  // -------------------------------------------------------------------
  // Copy this block, remove the leading "//", fill in your details and
  // save. It renders automatically in the timeline.
  // Place it ABOVE the existing entries if it is your most recent role.
  //
  // {
  //   company: "Company Name",
  //   role: "Job Title / Position",
  //   employmentType: "Full-time",
  //   duration: "Mon YYYY — Present",
  //   location: "City, Country / Remote",
  //   description: "One or two sentences about the role.",
  //   responsibilities: [
  //     "Key responsibility or achievement",
  //     "Key responsibility or achievement",
  //   ],
  //   technologies: ["Technology", "Skill"],
  //   // metrics: [{ label: "Metric", value: "00%" }],   // optional
  // },
  // ===================================================================
];

/** Field labels shown in the on-page placeholder card (mirrors the template above). */
export const experiencePlaceholderFields = [
  "Company Name",
  "Job Title / Position",
  "Employment Type",
  "Duration",
  "Location",
  "Description",
  "Key Responsibilities",
  "Technologies / Skills",
];
