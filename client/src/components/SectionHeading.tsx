import type { ReactNode } from "react";
import SplitText from "./fx/SplitText";
import Reveal from "./fx/Reveal";

type Props = {
  /** Terminal-style path shown above the heading, e.g. "~/projects". */
  path: string;
  title: string;
  children?: ReactNode;
  className?: string;
  /** Smaller title for headings that sit in a narrow sticky side column. */
  compact?: boolean;
};

/** Consistent heading block for every section. */
const SectionHeading = ({ path, title, children, className, compact }: Props) => (
  <div className={className}>
    <Reveal y={12}>
      <p className="path-label mb-5 flex items-center gap-2">
        <span className="inline-block h-px w-6 bg-primary/60" />
        {path}
      </p>
    </Reveal>
    <h2 className={compact ? "heading heading-compact" : "heading"}>
      <SplitText text={title} stagger={0.022} />
    </h2>
    {children && (
      <Reveal delay={0.15} className="mt-6 max-w-xl text-pretty text-muted-foreground">
        {children}
      </Reveal>
    )}
  </div>
);

export default SectionHeading;
