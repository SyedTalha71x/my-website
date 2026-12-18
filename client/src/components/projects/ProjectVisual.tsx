import type { Project } from "../../data/portfolio";

/**
 * Generated architecture diagram for a project: the project sits at the
 * centre and each technology from its stack is wired to it, with traffic
 * flowing along the links. Built from the project's own `tech` list, so it
 * updates automatically when the data changes.
 */
const ProjectVisual = ({ project }: { project: Project }) => {
  const [c1, c2] = project.colors;
  const W = 420;
  const H = 340;
  const cx = W / 2;
  const cy = H / 2;
  const items = project.tech.slice(0, 7);
  const rx = 150;
  const ry = 118;
  const id = project.title.replace(/[^a-z0-9]/gi, "").slice(0, 16);

  const nodes = items.map((label, i) => {
    const angle = -Math.PI / 2 + (i / items.length) * Math.PI * 2;
    return { label, x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry };
  });

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#080d15]">
      <div className="relative aspect-[420/340] w-full lg:aspect-auto lg:min-h-[300px] lg:flex-1">
      {/* glow */}
      <div
        className="absolute inset-0 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
        style={{ background: `radial-gradient(60% 55% at 50% 50%, ${c1}33, transparent 70%), radial-gradient(40% 40% at 80% 10%, ${c2}22, transparent 70%)` }}
      />
      {/* dot grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{ backgroundImage: "radial-gradient(rgb(138 151 168 / 0.25) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
      />

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        aria-hidden
      >
        <defs>
          <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
        </defs>

        {/* orbit */}
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="rgb(138 151 168 / 0.12)" strokeDasharray="2 6" />

        {nodes.map((n, i) => (
          <g key={n.label}>
            <line x1={cx} y1={cy} x2={n.x} y2={n.y} stroke="rgb(138 151 168 / 0.16)" strokeWidth="1" />
            <line
              x1={cx}
              y1={cy}
              x2={n.x}
              y2={n.y}
              stroke={`url(#g-${id})`}
              strokeWidth="1.5"
              strokeDasharray="4 20"
              strokeLinecap="round"
              style={{ animation: `dash-flow ${1.4 + (i % 3) * 0.35}s linear infinite` }}
            />
          </g>
        ))}

        {nodes.map((n) => {
          const w = Math.max(54, n.label.length * 6.6 + 20);
          return (
            <g key={`${n.label}-node`} transform={`translate(${n.x - w / 2}, ${n.y - 13})`}>
              <rect width={w} height="26" rx="13" fill="#0c121b" stroke="rgb(232 238 245 / 0.12)" />
              <text
                x={w / 2}
                y="17"
                textAnchor="middle"
                fill="#c9d3df"
                fontSize="10.5"
                fontFamily="JetBrains Mono Variable, ui-monospace, monospace"
              >
                {n.label}
              </text>
            </g>
          );
        })}

        {/* core */}
        <circle cx={cx} cy={cy} r="44" fill="none" stroke={`url(#g-${id})`} strokeOpacity="0.35" />
        <circle cx={cx} cy={cy} r="34" fill="#0c121b" stroke={`url(#g-${id})`} strokeWidth="1.5" />
      </svg>

      {/* core icon (HTML so lucide icons render crisply) */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <project.icon className="h-6 w-6" style={{ color: c1 }} />
      </div>

      </div>

      {project.metrics && (
        <ul className="relative flex flex-wrap gap-1.5 border-t border-white/[0.06] p-3">
          {project.metrics.map((m) => (
            <li
              key={m}
              className="rounded-full border border-white/10 bg-background/70 px-2.5 py-1 font-mono text-[11px] text-foreground backdrop-blur-md"
            >
              {m}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProjectVisual;
