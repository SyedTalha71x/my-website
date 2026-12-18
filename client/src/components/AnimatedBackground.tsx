/**
 * Fixed, site-wide atmosphere: a faint engineering grid, two slowly drifting
 * light fields and film grain. Pure CSS (no per-frame JS) so it costs almost
 * nothing while scrolling.
 */
const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.55'/></svg>\")";

const AnimatedBackground = () => (
  <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    {/* Grid */}
    <div
      className="absolute inset-0 opacity-[0.35]"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgb(138 151 168 / 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgb(138 151 168 / 0.07) 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
      }}
    />
    {/* Light fields */}
    <div
      className="absolute -top-[20%] -left-[10%] h-[70vmax] w-[70vmax] rounded-full opacity-[0.16] blur-[110px] animate-drift"
      style={{ background: "radial-gradient(circle, #2dd4bf 0%, transparent 65%)" }}
    />
    <div
      className="absolute -bottom-[30%] -right-[15%] h-[75vmax] w-[75vmax] rounded-full opacity-[0.14] blur-[120px] animate-drift"
      style={{ background: "radial-gradient(circle, #6e8bff 0%, transparent 65%)", animationDelay: "-11s" }}
    />
    {/* Grain */}
    <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay" style={{ backgroundImage: NOISE }} />
  </div>
);

export default AnimatedBackground;
