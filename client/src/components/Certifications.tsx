// NOTE: This section is currently disabled in src/pages/Index.tsx.
// It has been restyled to match the rest of the site so it can be re-enabled
// at any time by uncommenting <Certifications /> there (and the nav item in
// src/data/portfolio.ts if you want a link to it).
import { Award, BookOpen } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./fx/Reveal";

const certs = [
  { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", icon: Award, status: "Completed" },
  { title: "Linux System Administration", issuer: "Linux Foundation", icon: Award, status: "Completed" },
  { title: "Kubernetes for Developers", issuer: "CNCF / Udemy", icon: BookOpen, status: "In Progress" },
  { title: "HashiCorp Terraform Associate", issuer: "HashiCorp", icon: BookOpen, status: "In Progress" },
];

const Certifications = () => (
  <section id="certifications" className="section">
    <div className="container-x">
      <SectionHeading path="~/certifications" title="Always learning" className="mb-14" />
      <ul className="grid gap-4 sm:grid-cols-2">
        {certs.map((cert, i) => (
          <Reveal as="li" key={cert.title} delay={0.07 * i} className="glass flex items-start gap-4 rounded-2xl p-6">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <cert.icon className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground stretch-semi">{cert.title}</h3>
              <p className="mt-0.5 text-sm text-muted-foreground">{cert.issuer}</p>
            </div>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] ${
                cert.status === "Completed" ? "bg-primary/10 text-primary" : "bg-pending/10 text-pending"
              }`}
            >
              {cert.status}
            </span>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default Certifications;
