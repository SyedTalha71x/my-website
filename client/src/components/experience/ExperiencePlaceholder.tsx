import { motion } from "framer-motion";
import { experiencePlaceholderFields } from "../../data/experience";
import { EASE_OUT_EXPO } from "../../lib/motion";

/**
 * =====================================================================
 *  [ADD YOUR UPDATED WORK EXPERIENCE HERE]
 *  This card is only a visual placeholder. Add real roles in
 *  src/data/experience.ts. To hide this card, set
 *  SHOW_EXPERIENCE_PLACEHOLDER = false in that file.
 * =====================================================================
 */
const ExperiencePlaceholder = () => (
  <motion.li
    className="relative pl-10 sm:pl-14"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10% 0px" }}
    transition={{ duration: 1, ease: EASE_OUT_EXPO }}
    data-placeholder="work-experience"
  >
    <span
      aria-hidden
      className="absolute left-0 top-6 h-[15px] w-[15px] -translate-x-1/2 rounded-full border border-dashed border-pending bg-background"
    />

    <div className="rounded-2xl border border-dashed border-pending/40 bg-pending/[0.03] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 font-mono text-xs text-pending">
          <span className="h-2 w-2 animate-pulse rounded-full bg-pending" />
          queued: awaiting update
        </p>
        <code className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-muted-foreground">
          src/data/experience.ts
        </code>
      </div>

      <h3 className="mt-5 font-mono text-base font-semibold text-foreground sm:text-lg">
        [ADD YOUR UPDATED WORK EXPERIENCE HERE]
      </h3>

      <dl className="mt-6 grid gap-px overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.06] sm:grid-cols-2">
        {experiencePlaceholderFields.map((field) => (
          <div key={field} className="flex items-baseline justify-between gap-4 bg-background/95 px-4 py-3">
            <dt className="text-sm text-secondary-foreground">{field}:</dt>
            <dd className="font-mono text-xs text-muted-foreground/70">to be added</dd>
          </div>
        ))}
      </dl>
    </div>
  </motion.li>
);

export default ExperiencePlaceholder;
