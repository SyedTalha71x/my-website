import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionHeading from "./SectionHeading";
import ExperienceItem from "./experience/ExperienceItem";
import ExperiencePlaceholder from "./experience/ExperiencePlaceholder";
import { experiences, SHOW_EXPERIENCE_PLACEHOLDER } from "../data/experience";

/**
 * Work Experience timeline.
 * Content comes from src/data/experience.ts. Edit that file to add, change
 * or remove roles. See "[ADD YOUR UPDATED WORK EXPERIENCE HERE]" there.
 */
const Experience = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="section">
      <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading compact path="~/experience" title="Professional journey">
              From backend development to DevOps engineering, building scalable systems and automating infrastructure.
            </SectionHeading>
          </div>
        </div>

        <div className="relative lg:col-span-8">
          {/* track + scroll-linked fill */}
          <span aria-hidden className="absolute bottom-0 left-0 top-2 w-px bg-white/[0.08]" />
          <motion.span
            aria-hidden
            className="absolute bottom-0 left-0 top-2 w-px origin-top bg-gradient-to-b from-primary via-primary to-accent"
            style={{ scaleY: fill }}
          />

          <ol ref={listRef} className="relative">
            {experiences.map((entry, i) => (
              <ExperienceItem key={`${entry.company}-${entry.role}`} entry={entry} current={i === 0} />
            ))}
            {SHOW_EXPERIENCE_PLACEHOLDER && <ExperiencePlaceholder />}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
