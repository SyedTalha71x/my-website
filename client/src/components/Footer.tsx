import { ArrowUp, Terminal } from "lucide-react";
import { motion } from "framer-motion";
import { useLenis } from "./fx/lenis-context";
import { contactLinks, profile } from "../data/portfolio";
import { EASE_OUT_EXPO } from "../lib/motion";

const Footer = () => {
  const lenis = useLenis();
  const toTop = () => (lenis ? lenis.scrollTo(0, { duration: 1.8 }) : window.scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.07] px-5 pb-8 pt-16 sm:px-8 lg:px-12">
      <div className="container-x">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {contactLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" onClick={toTop} className="btn btn-ghost h-11 self-start text-sm sm:self-auto">
            Back to top
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

        {/* Wordmark */}
        <motion.p
          aria-hidden
          className="display mt-16 select-none whitespace-nowrap text-[clamp(1.6rem,6.9vw,7.4rem)] leading-[0.85] text-transparent [-webkit-text-stroke:1px_rgb(232_238_245/0.14)]"
          initial={{ y: "40%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
        >
          {profile.name}
        </motion.p>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.07] pt-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span className="inline-flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-primary" />
            {"<DevOps />"} © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Built with React + Tailwind</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
