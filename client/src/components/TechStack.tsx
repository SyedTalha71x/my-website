import SectionHeading from "./SectionHeading";
import Reveal from "./fx/Reveal";
import { stack } from "../data/portfolio";

/** Column spans for the bento layout, in order of `stack`. */
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-12"];

const setSpot = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

const TechStack = () => (
  <section id="techstack" className="section">
    <div className="container-x">
      <SectionHeading path="~/stack" title="Tools of the trade" className="mb-14 lg:mb-20">
        The platforms and tooling I use to provision, ship, and observe production systems.
      </SectionHeading>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {stack.map((cat, i) => {
          const wide = i === stack.length - 1;
          return (
            <Reveal key={cat.title} delay={(i % 3) * 0.08} className={`${SPANS[i]} ${wide ? "sm:col-span-2" : ""}`}>
              <article
                onPointerMove={setSpot}
                className={`spotlight group glass flex h-full flex-col overflow-hidden rounded-[1.25rem] p-6 sm:p-7 ${
                  wide ? "lg:flex-row lg:items-center lg:gap-10" : ""
                }`}
              >
                <header className={`flex items-center justify-between gap-4 ${wide ? "lg:w-72 lg:shrink-0" : "mb-8"}`}>
                  <div className="flex items-center gap-3.5">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-primary transition-all duration-500 group-hover:border-primary/40 group-hover:shadow-[0_0_24px_-4px_rgba(45,212,191,0.5)]">
                      <cat.icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-foreground stretch-semi">{cat.title}</h3>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{cat.tools.length} tools</span>
                </header>

                <ul className={`flex flex-wrap gap-2 ${wide ? "max-lg:mt-8" : "mt-auto"}`}>
                  {cat.tools.map((tool) => (
                    <li key={tool} className="chip">
                      {tool}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default TechStack;
