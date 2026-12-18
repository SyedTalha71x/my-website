import { motion } from "framer-motion";
import { EASE_OUT_EXPO, usePrefersReducedMotion } from "../../lib/motion";

type Line = { kind: "cmd" | "out" | "ok"; text: string };

const LINES: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "syed-talha-hussain (devops engineer)" },
  { kind: "cmd", text: "terraform apply -auto-approve" },
  { kind: "ok", text: "Apply complete! Resources: 107 added, 0 changed, 0 destroyed." },
  { kind: "cmd", text: "kubectl rollout status deploy/api" },
  { kind: "ok", text: 'deployment "api" successfully rolled out' },
];

const steps = (n: number) => (t: number) => Math.floor(t * n) / n;

/** Start offset (s) of each line relative to the first one. */
const OFFSETS = LINES.reduce<number[]>((acc, _line, i) => {
  const prev = i === 0 ? 0 : acc[i - 1] + (LINES[i - 1].kind === "cmd" ? 0.55 + LINES[i - 1].text.length * 0.025 : 0.35);
  acc.push(prev);
  return acc;
}, []);

/** A small glass terminal that "runs" a few commands after the hero loads. */
const TerminalCard = ({ startDelay = 1.2 }: { startDelay?: number }) => {
  const reduced = usePrefersReducedMotion();
  return (
    <div className="glass overflow-hidden rounded-2xl" data-cursor="terminal">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 font-mono text-[11px] text-muted-foreground">zsh  ~/infra</span>
      </div>
      <div className="space-y-1.5 px-4 py-4 font-mono text-[12.5px] leading-relaxed sm:px-5">
        {LINES.map((line, i) => {
          const isCmd = line.kind === "cmd";
          const d = startDelay + OFFSETS[i];
          return (
            <div key={i} className="flex gap-2">
              {isCmd && <span className="select-none text-primary">$</span>}
              <motion.span
                className={
                  isCmd ? "text-foreground" : line.kind === "ok" ? "text-primary/90" : "text-muted-foreground"
                }
                initial={reduced ? false : { clipPath: "inset(0 100% 0 0)", opacity: isCmd ? 1 : 0 }}
                animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
                transition={{
                  clipPath: {
                    delay: d,
                    duration: isCmd ? line.text.length * 0.025 : 0.01,
                    ease: isCmd ? steps(line.text.length) : "linear",
                  },
                  opacity: { delay: d, duration: 0.3, ease: EASE_OUT_EXPO },
                }}
              >
                {line.text}
              </motion.span>
            </div>
          );
        })}
        <div className="flex gap-2">
          <span className="select-none text-primary">$</span>
          <span className="inline-block h-[1.1em] w-2 translate-y-[0.15em] bg-primary/80 animate-blink" />
        </div>
      </div>
    </div>
  );
};

export default TerminalCard;
