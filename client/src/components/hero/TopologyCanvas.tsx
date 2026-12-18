import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean; phase: number };
type Packet = { a: number; b: number; t: number; speed: number; color: string };

const TEAL = "45, 212, 191";
const BLUE = "110, 139, 255";
const LINK_DIST = 165;
const CURSOR_DIST = 210;

/**
 * Live "infrastructure topology": drifting service nodes, links that form
 * and break with distance, and packets of traffic travelling across them.
 * The cursor acts as an extra node that the network connects to.
 *
 * Performance: DPR capped, node count scales with area, loop pauses when the
 * hero is off-screen or the tab is hidden, single static frame for reduced motion.
 */
const TopologyCanvas = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    const packets: Packet[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let running = false;
    let visible = true;
    let lastSpawn = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(22, Math.min(78, Math.round((w * h) / 21000)));
      nodes = Array.from({ length: count }, () => {
        const hub = Math.random() < 0.16;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: hub ? 2.6 : 1.3 + Math.random() * 0.6,
          hub,
          phase: Math.random() * Math.PI * 2,
        };
      });
      packets.length = 0;
    };

    const spawnPacket = () => {
      // pick a random linked pair
      for (let tries = 0; tries < 12; tries++) {
        const a = (Math.random() * nodes.length) | 0;
        const na = nodes[a];
        let best = -1;
        let bestD = Infinity;
        for (let j = 0; j < nodes.length; j++) {
          if (j === a) continue;
          const dx = nodes[j].x - na.x;
          const dy = nodes[j].y - na.y;
          const d = dx * dx + dy * dy;
          if (d < LINK_DIST * LINK_DIST && d < bestD && Math.random() > 0.35) {
            best = j;
            bestD = d;
          }
        }
        if (best >= 0) {
          packets.push({
            a,
            b: best,
            t: 0,
            speed: 0.006 + Math.random() * 0.01,
            color: Math.random() < 0.72 ? TEAL : BLUE,
          });
          return;
        }
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);

      // move
      if (!reduced) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = w + 20;
          if (n.x > w + 20) n.x = -20;
          if (n.y < -20) n.y = h + 20;
          if (n.y > h + 20) n.y = -20;
          if (mouse.active) {
            const dx = n.x - mouse.x;
            const dy = n.y - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 120 * 120 && d2 > 1) {
              const f = (1 - Math.sqrt(d2) / 120) * 0.6;
              n.x += (dx / Math.sqrt(d2)) * f;
              n.y += (dy / Math.sqrt(d2)) * f;
            }
          }
        }
      }

      // links
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.22;
            ctx.strokeStyle = `rgba(138, 151, 168, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (mouse.active) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < CURSOR_DIST * CURSOR_DIST) {
            const alpha = (1 - Math.sqrt(d2) / CURSOR_DIST) * 0.55;
            ctx.strokeStyle = `rgba(${TEAL}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // packets
      if (!reduced) {
        if (time - lastSpawn > 260 && packets.length < 16) {
          spawnPacket();
          lastSpawn = time;
        }
        for (let i = packets.length - 1; i >= 0; i--) {
          const p = packets[i];
          p.t += p.speed;
          if (p.t >= 1) {
            packets.splice(i, 1);
            continue;
          }
          const a = nodes[p.a];
          const b = nodes[p.b];
          const x = a.x + (b.x - a.x) * p.t;
          const y = a.y + (b.y - a.y) * p.t;
          const tx = a.x + (b.x - a.x) * Math.max(0, p.t - 0.18);
          const ty = a.y + (b.y - a.y) * Math.max(0, p.t - 0.18);
          const grad = ctx.createLinearGradient(tx, ty, x, y);
          grad.addColorStop(0, `rgba(${p.color}, 0)`);
          grad.addColorStop(1, `rgba(${p.color}, 0.9)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.fillStyle = `rgba(${p.color}, 1)`;
          ctx.beginPath();
          ctx.arc(x, y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.lineWidth = 1;
      }

      // nodes
      for (const n of nodes) {
        const pulse = reduced ? 0.5 : Math.sin(time * 0.0015 + n.phase) * 0.5 + 0.5;
        if (n.hub) {
          ctx.strokeStyle = `rgba(${TEAL}, ${0.18 + pulse * 0.22})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 4 + pulse * 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = `rgba(${TEAL}, 0.95)`;
        } else {
          ctx.fillStyle = `rgba(200, 212, 226, ${0.35 + pulse * 0.25})`;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    build();
    draw(0);
    start();

    const ro = new ResizeObserver(() => {
      build();
      draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = mouse.y >= 0 && mouse.y <= r.height;
    };
    const onLeave = () => (mouse.active = false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
};

export default TopologyCanvas;
