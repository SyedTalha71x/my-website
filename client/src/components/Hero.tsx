import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import TopologyCanvas from "./hero/TopologyCanvas";
import TerminalCard from "./hero/TerminalCard";
import SplitText from "./fx/SplitText";
import Magnetic from "./fx/Magnetic";
import Marquee from "./fx/Marquee";
import { heroRoles, profile, stack } from "../data/portfolio";
import { EASE_OUT_EXPO, usePrefersReducedMotion } from "../lib/motion";

/** Types out each role, pauses, deletes it, moves to the next. */
function useTypewriter(words: string[], enabled: boolean) {
  const [text, setText] = useState(enabled ? "" : words[0]);

  useEffect(() => {
    if (!enabled) return;
    let word = 0;
    let len = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = words[word];
      if (!deleting) {
        len++;
        setText(current.slice(0, len));
        if (len === current.length) {
          deleting = true;
          timer = setTimeout(tick, 2000);
          return;
        }
        timer = setTimeout(tick, 60);
      } else {
        len--;
        setText(current.slice(0, len));
        if (len === 0) {
          deleting = false;
          word = (word + 1) % words.length;
        }
        timer = setTimeout(tick, 30);
      }
    };
    timer = setTimeout(tick, 1300);
    return () => clearTimeout(timer);
  }, [words, enabled]);

  return text;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1.1, delay, ease: EASE_OUT_EXPO },
});

const allTools = stack.flatMap((c) => c.tools);

const Hero = () => {
  const reduced = usePrefersReducedMotion();
  const role = useTypewriter(heroRoles, !reduced);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const canvasScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section ref={ref} id="top" className="relative z-10 flex min-h-[100svh] flex-col overflow-hidden">
      {/* Live topology */}
      <motion.div
        className="absolute inset-0"
        style={reduced ? undefined : { scale: canvasScale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.2, ease: "easeOut" }}
      >
        <TopologyCanvas className="h-full w-full [mask-image:radial-gradient(ellipse_90%_75%_at_60%_35%,#000_35%,transparent_80%)]" />
      </motion.div>

      <div className="container-x relative flex flex-1 flex-col justify-center px-5 pb-10 pt-[calc(var(--nav-h)+2rem)] sm:px-8 lg:px-12">
        <motion.div {...fadeUp(0.1)} className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-3.5 py-1.5 font-mono text-xs text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Available for opportunities
          </span>
          <span className="font-mono text-xs text-muted-foreground">{profile.name}</span>
        </motion.div>

        <motion.h1
          className="display text-[clamp(3.1rem,10.8vw,10.5rem)] text-foreground"
          style={reduced ? undefined : { y: titleY, opacity: titleOpacity }}
        >
          <SplitText as="div" text="DevOps" immediate delay={0.2} stagger={0.045} />
          <SplitText
            as="div"
            text="Engineer"
            immediate
            delay={0.42}
            stagger={0.045}
            className="mt-[0.16em] text-transparent [-webkit-text-stroke:1.5px_rgb(232_238_245/0.85)] sm:pl-[8vw] lg:pl-[14vw]"
          />
        </motion.h1>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <motion.p
              {...fadeUp(0.75)}
              className="mb-5 h-7 font-mono text-[0.95rem] text-primary sm:text-base"
              aria-live="off"
            >
              <span className="text-muted-foreground">&gt; </span>
              {role}
              <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.18em] bg-primary animate-blink" />
            </motion.p>
            <motion.p {...fadeUp(0.85)} className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {profile.intro}
            </motion.p>
            <motion.div {...fadeUp(1)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic>
                <a href="#projects" className="btn btn-primary w-full sm:w-auto">
                  View projects
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn btn-ghost w-full sm:w-auto">
                  <Mail className="h-4 w-4" />
                  Contact me
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            className="hidden sm:block lg:col-span-5 lg:col-start-8"
            style={reduced ? undefined : { y: cardY }}
            initial={{ opacity: 0, y: 40, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1.4, delay: 0.9, ease: EASE_OUT_EXPO }}
          >
            <TerminalCard startDelay={1.5} />
          </motion.div>
        </div>
      </div>

      {/* Tool ticker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="relative border-y border-white/[0.06] bg-background/40 py-4 backdrop-blur-sm"
      >
        <Marquee duration={55}>
          {allTools.map((t) => (
            <span key={t} className="flex items-center gap-10 pr-10 text-sm text-muted-foreground stretch-semi">
              {t}
              <span className="h-1 w-1 rounded-full bg-primary/50" />
            </span>
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
};

export default Hero;
