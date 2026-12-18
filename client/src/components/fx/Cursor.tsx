import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer, usePrefersReducedMotion } from "../../lib/motion";

const INTERACTIVE = "a, button, [role='button'], [data-cursor]";

/**
 * Two-part cursor: a precise dot plus a trailing ring that grows over
 * interactive elements. Only on mouse/trackpad devices without reduced motion.
 */
const Cursor = () => {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.6 });

  const [hover, setHover] = useState<string | null>(null);
  const [hidden, setHidden] = useState(true);
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const target = (e.target as Element | null)?.closest?.(INTERACTIVE);
      if (target) {
        setHover(target.getAttribute("data-cursor") || "link");
      } else {
        setHover(null);
      }
    };
    const leave = () => setHidden(true);
    const pDown = () => setDown(true);
    const pUp = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", pDown);
    window.addEventListener("pointerup", pUp);
    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", pDown);
      window.removeEventListener("pointerup", pUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const isText = hover === "text";
  const size = hover && !isText ? 56 : 32;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute left-0 top-0 rounded-full border border-primary/70"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: size,
          height: size,
          opacity: hidden || isText ? 0 : 1,
          scale: down ? 0.82 : 1,
          backgroundColor: hover && !isText ? "rgba(45,212,191,0.10)" : "rgba(45,212,191,0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      />
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-primary"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: hidden || isText ? 0 : 1, scale: hover ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
};

export default Cursor;
