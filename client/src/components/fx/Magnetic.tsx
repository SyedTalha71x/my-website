import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer, usePrefersReducedMotion } from "../../lib/motion";

type Props = {
  children: ReactNode;
  /** How far (0–1) the element follows the pointer. */
  strength?: number;
  className?: string;
};

/** Wraps a button/link so it gently pulls toward the cursor. No-op on touch / reduced motion. */
const Magnetic = ({ children, strength = 0.35, className }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const active = fine && !reduced;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (!active || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * strength);
    my.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={active ? { x, y } : undefined}
      className={`inline-flex ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
