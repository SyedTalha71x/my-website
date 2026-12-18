import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "../../lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in px. */
  y?: number;
  as?: "div" | "li" | "p";
};

/** Soft blur-and-rise entrance when the element scrolls into view. */
const Reveal = ({ children, className, delay = 0, y = 28, as = "div" }: Props) => {
  const Tag = as === "li" ? motion.li : as === "p" ? motion.p : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
