import SectionHeading from "./SectionHeading";
import Reveal from "./fx/Reveal";
import ScrollText from "./fx/ScrollText";
import CountUp from "./fx/CountUp";
import { about, highlights, stats } from "../data/portfolio";

const About = () => (
  <section id="about" className="section">
    <div className="container-x">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading compact path="~/about" title={about.heading} />
          </div>
        </div>

        <div className="lg:col-span-8">
          <ScrollText
            text={about.lede}
            className="text-balance text-[clamp(1.55rem,3.1vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.02em] text-foreground stretch-semi"
          />

          <div className="mt-12 grid gap-6 text-muted-foreground md:grid-cols-2 md:gap-10">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08} as="p" className={`text-pretty leading-relaxed ${i === 2 ? "md:col-span-2" : ""}`}>
                {p}
              </Reveal>
            ))}
          </div>

          <ul className="mt-14 grid overflow-hidden rounded-2xl border border-white/[0.07] sm:grid-cols-2">
            {highlights.map((item, i) => (
              <Reveal
                as="li"
                key={item.label}
                delay={i * 0.07}
                className="group flex items-start gap-4 border-white/[0.07] p-6 transition-colors duration-500 hover:bg-white/[0.025] max-sm:border-b max-sm:last:border-b-0 sm:[&:nth-child(-n+2)]:border-b sm:[&:nth-child(odd)]:border-r"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-foreground stretch-semi">{item.label}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>

      <dl className="mt-20 grid grid-cols-2 gap-y-10 border-t border-white/[0.07] pt-10 lg:mt-28 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="pr-6 lg:border-l lg:border-white/[0.07] lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <CountUp
                value={s.value}
                decimals={s.decimals}
                prefix={s.prefix}
                suffix={s.suffix}
                className="display block text-[clamp(2.4rem,5vw,4rem)] text-foreground"
              />
              <p className="mt-3 max-w-[16rem] text-sm text-muted-foreground" aria-hidden>
                {s.label}
              </p>
            </dd>
          </Reveal>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
