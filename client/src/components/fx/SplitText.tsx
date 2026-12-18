import { motion, type Variants } from "framer-motion";
import { EASE_OUT_EXPO } from "../../lib/motion";

type Props = {
  text: string;
  className?: string;
  /** Delay before the first character starts (s). */
  delay?: number;
  /** Delay between characters (s). */
  stagger?: number;
  /** Animate on mount (hero) instead of when scrolled into view. */
  immediate?: boolean;
  as?: "span" | "div";
};

const container = (delay: number, stagger: number): Variants => ({
  hidden: {},
  show: { transition: { delayChildren: delay, staggerChildren: stagger } },
});

const char: Variants = {
  hidden: { y: "105%", rotate: 6 },
  show: { y: "0%", rotate: 0, transition: { duration: 1.1, ease: EASE_OUT_EXPO } },
};

/**
 * Masked per-character reveal. Screen readers get the plain string;
 * the animated characters are aria-hidden.
 */
const SplitText = ({ text, className, delay = 0, stagger = 0.035, immediate = false, as = "span" }: Props) => {
  const Tag = as === "div" ? motion.div : motion.span;
  const words = text.split(" ");

  return (
    <Tag
      className={className}
      variants={container(delay, stagger)}
      initial="hidden"
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } })}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {Array.from(word).map((c, ci) => (
            <span key={ci} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
              <motion.span className="inline-block origin-bottom-left will-change-transform" variants={char}>
                {c}
              </motion.span>
            </span>
          ))}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
};

export default SplitText;
