import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Seconds per loop. */
  duration?: number;
  reverse?: boolean;
  className?: string;
};

/** Infinite, GPU-only (transform) marquee. Pauses on hover; static for reduced motion. */
const Marquee = ({ children, duration = 40, reverse = false, className }: Props) => (
  <div className={`group flex overflow-hidden mask-fade-x ${className ?? ""}`}>
    <div
      className="flex w-max shrink-0 animate-marquee group-hover:[animation-play-state:paused]"
      style={{
        ["--marquee-duration" as string]: `${duration}s`,
        animationDirection: reverse ? "reverse" : "normal",
      }}
    >
      <div className="flex shrink-0 items-center">{children}</div>
      <div className="flex shrink-0 items-center" aria-hidden>
        {children}
      </div>
    </div>
  </div>
);

export default Marquee;
