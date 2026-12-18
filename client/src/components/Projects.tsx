import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ProjectVisual from "./projects/ProjectVisual";
import Magnetic from "./fx/Magnetic";
import Reveal from "./fx/Reveal";
import { profile, projects, type Project } from "../data/portfolio";
import { EASE_OUT_EXPO, useMediaQuery, usePrefersReducedMotion } from "../lib/motion";

type CardProps = {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stacked: boolean;
};

const ProjectCard = ({ project, index, total, progress, stacked }: CardProps) => {
  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.045;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dim = useTransform(progress, [start, 1], [0, index === total - 1 ? 0 : 0.55]);

  return (
    <div
      className="lg:sticky"
      style={stacked ? { top: `calc(var(--nav-h) + 2.5rem + ${index * 1.5}rem)` } : undefined}
    >
      <motion.article
        style={{
          ...(stacked ? { scale } : {}),
          ["--orbit-a" as string]: project.colors[0],
          ["--orbit-b" as string]: project.colors[1],
        }}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
        className="orbit-border group relative origin-top overflow-hidden rounded-[1.75rem] border border-white/[0.07] bg-gradient-to-b from-[#0e1520] to-[#0a1018] p-5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <span
                className="grid h-11 w-11 place-items-center rounded-xl"
                style={{ background: `linear-gradient(135deg, ${project.colors[0]}, ${project.colors[1]})` }}
              >
                <project.icon className="h-5 w-5 text-white" />
              </span>
              {project.badge && (
                <span
                  className="rounded-full px-2.5 py-1 font-mono text-[11px] font-medium text-white"
                  style={{ background: `linear-gradient(90deg, ${project.colors[0]}, ${project.colors[1]})` }}
                >
                  {project.badge}
                </span>
              )}
            </div>

            <h3 className="text-balance text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-foreground stretch-wide">
              {project.title}
            </h3>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">{project.desc}</p>

            <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm text-secondary-foreground">
                  <span
                    className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: project.colors[0] }}
                  />
                  {f}
                </li>
              ))}
            </ul>

            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
              {project.tech.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 lg:mt-auto lg:pt-8">
              <Magnetic strength={0.2}>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost h-11 text-sm"
                  aria-label={`View code for ${project.title} on GitHub`}
                >
                  <Github className="h-4 w-4" />
                  View code
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ProjectVisual project={project} />
          </div>
        </div>

        {stacked && (
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-background" style={{ opacity: dim }} />
        )}
      </motion.article>
    </div>
  );
};

const Projects = () => {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery("(min-width: 1024px)");
  const reduced = usePrefersReducedMotion();
  const stacked = desktop && !reduced;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading path="~/projects" title="Things I've built" className="mb-14 lg:mb-20">
          Real world DevOps implementations focusing on high availability, automation, and production grade practices.
        </SectionHeading>

        <div ref={ref} className="relative flex flex-col gap-6 lg:gap-[14vh]">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} total={projects.length} progress={scrollYProgress} stacked={stacked} />
          ))}
        </div>

        <Reveal className="mt-16 flex justify-center lg:mt-24">
          <Magnetic>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Github className="h-4 w-4" />
              View more on GitHub
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
