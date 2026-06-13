import { useEffect, useRef } from "react";

const PARTICLE_COUNT = 160;
const MAX_DIST = 130;
const SPEED = 0.38;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  hue: number; // 190=teal, 210=blue, 260=purple
}

function flowAngle(x: number, y: number, t: number): number {
  return (
    Math.sin(x * 0.005 + t * 0.28) * 1.2 +
    Math.cos(y * 0.006 + t * 0.19) * 0.9 +
    Math.sin((x + y) * 0.004 + t * 0.23) * 0.6
  );
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const tRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0;

    function resize() {
      if (!canvas || !ctx) return;
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * devicePixelRatio;
      canvas.height = H * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    }

    function spawn(): Particle[] {
      return Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * SPEED,
        vy: (Math.random() - 0.5) * SPEED,
        size: Math.random() * 1.6 + 0.5,
        opacity: Math.random() * 0.5 + 0.15,
        hue: [195, 210, 220, 258][Math.floor(Math.random() * 4)],
      }));
    }

    resize();
    particlesRef.current = spawn();

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      tRef.current += 0.012;
      const t = tRef.current;
      const ps = particlesRef.current;

      // Update positions
      ps.forEach((p) => {
        const angle = flowAngle(p.x, p.y, t);
        p.vx += Math.cos(angle) * 0.012;
        p.vy += Math.sin(angle) * 0.012;
        // Dampen so they don't accelerate forever
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        // Wrap
        if (p.x < -4) p.x = W + 4;
        if (p.x > W + 4) p.x = -4;
        if (p.y < -4) p.y = H + 4;
        if (p.y > H + 4) p.y = -4;
      });

      // Draw connections
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const dx = ps[i].x - ps[j].x;
          const dy = ps[i].y - ps[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_DIST) {
            const alpha = (1 - d / MAX_DIST) * 0.18;
            ctx.beginPath();
            ctx.strokeStyle = `hsla(${(ps[i].hue + ps[j].hue) / 2}, 55%, 65%, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(ps[i].x, ps[i].y);
            ctx.lineTo(ps[j].x, ps[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      ps.forEach((p) => {
        // Glow ring
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 5);
        grad.addColorStop(0, `hsla(${p.hue}, 70%, 72%, ${p.opacity * 0.6})`);
        grad.addColorStop(1, `hsla(${p.hue}, 70%, 72%, 0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 5, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 78%, ${p.opacity})`;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);

    const ro = new ResizeObserver(() => {
      resize();
      particlesRef.current = spawn();
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <>
      {/* Deep dark base */}
      <div className="absolute inset-0 bg-[#09080A]" aria-hidden="true" />

      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      />

      {/* Subtle large color glows layered on top for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 20%, rgba(44,140,130,0.10) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 20% 80%, rgba(74,100,180,0.12) 0%, transparent 60%)",
        }}
      />

      {/* Vignette edges */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 120% 100% at 50% 50%, transparent 55%, rgba(9,8,10,0.85) 100%)",
        }}
      />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        aria-hidden="true"
        style={{
          background: "linear-gradient(to top, #09080A 0%, transparent 100%)",
        }}
      />
    </>
  );
}
