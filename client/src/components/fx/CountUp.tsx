import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import { EASE_OUT_EXPO, usePrefersReducedMotion } from "../../lib/motion";

type Props = { value: number; decimals?: number; prefix?: string; suffix?: string; className?: string };

/** Counts up to `value` once when scrolled into view. Writes to the DOM directly (no re-renders). */
const CountUp = ({ value, decimals = 0, prefix = "", suffix = "", className }: Props) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = usePrefersReducedMotion();
  const final = `${prefix}${value.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    if (!inView || reduced || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: EASE_OUT_EXPO,
      onUpdate: (v) => (el.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, reduced, value, decimals, prefix, suffix]);

  return (
    <span ref={ref} className={className} aria-label={final}>
      {final}
    </span>
  );
};

export default CountUp;
