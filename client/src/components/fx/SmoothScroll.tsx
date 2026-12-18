import { useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { usePrefersReducedMotion } from "../../lib/motion";
import { LenisContext } from "./lenis-context";

/**
 * Smooth, inertia-based scrolling for wheel / trackpad.
 * Touch devices keep native scrolling. Disabled entirely for reduced-motion users.
 */
const SmoothScroll = ({ children }: { children: ReactNode }) => {
  const reduced = usePrefersReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reduced) return;

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: { offset: -72 },
    });

    let raf = 0;
    const loop = (time: number) => {
      instance.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    // Publishing an external instance to context; this is the intended sync point.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);

    return () => {
      cancelAnimationFrame(raf);
      instance.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
};

export default SmoothScroll;
