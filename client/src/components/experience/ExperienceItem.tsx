import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import type { ExperienceEntry } from "../../data/experience";
import { EASE_OUT_EXPO } from "../../lib/motion";

/** One role on the timeline. Every optional field renders only when provided. */
const ExperienceItem = ({ entry, current }: { entry: ExperienceEntry; current?: boolean }) => (
  <motion.li
    className="relative pb-16 pl-10 last:pb-0 sm:pl-14"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-15% 0px" }}
  >
    {/* node on the line */}
    <motion.span
      aria-hidden
      className="absolute left-0 top-1.5 grid h-[15px] w-[15px] -translate-x-1/2 place-items-center rounded-full border border-primary/50 bg-background"
      variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { duration: 0.6, ease: EASE_OUT_EXPO } } }}
    >
      <span className={`h-[7px] w-[7px] rounded-full bg-primary ${current ? "animate-pulse" : ""}`} />
    </motion.span>

    <motion.div
      variants={{
        hidden: { opacity: 0, x: 24 },
        show: { opacity: 1, x: 0, transition: { duration: 1, ease: EASE_OUT_EXPO, staggerChildren: 0.06 } },
      }}
    >
      <p className="font-mono text-[13px] text-primary">
        {entry.duration}
        {entry.employmentType && <span className="text-muted-foreground"> / {entry.employmentType}</span>}
      </p>

      <h3 className="mt-3 text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-tight tracking-[-0.03em] text-foreground stretch-wide">
        {entry.role}
      </h3>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Briefcase className="h-3.5 w-3.5" />
          {entry.company}
        </span>
        {entry.location && (
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {entry.location}
          </span>
        )}
      </div>

      {entry.description && <p className="mt-5 max-w-2xl text-pretty text-secondary-foreground">{entry.description}</p>}

      <ul className="mt-6 space-y-3">
        {entry.responsibilities.map((r) => (
          <motion.li
            key={r}
            variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT_EXPO } } }}
            className="flex gap-3 text-[0.95rem] leading-relaxed text-muted-foreground"
          >
            <span className="mt-[0.7em] h-px w-3 shrink-0 bg-primary/70" />
            <span className="text-pretty">{r}</span>
          </motion.li>
        ))}
      </ul>

      {entry.metrics && entry.metrics.length > 0 && (
        <dl className="mt-7 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.07] sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none">
          {entry.metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse bg-background/90 px-4 py-3">
              <dt className="mt-0.5 text-xs text-muted-foreground">{m.label}</dt>
              <dd className="text-xl font-bold text-foreground stretch-wide">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {entry.technologies && entry.technologies.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {entry.technologies.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  </motion.li>
);

export default ExperienceItem;
