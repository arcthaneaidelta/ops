import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  w: number;
  h: number;
  opacity: number;
  targetOpacity: number;
  pulsePhase: number;
}

interface Packet {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  opacity: number;
}

const NODE_LABELS = [
  "SOP Upload",
  "AI Structuring",
  "Normalization",
  "Draft Template",
  "Human Review",
  "Approved",
  "Deployment Prep",
  "Propagation",
  "Governance Check",
  "Audit Log",
  "Tenant Isolation",
  "Rollback Safe",
  "Schema Validation",
  "Portfolio Sync",
];

function measureNodeWidth(label: string): number {
  return label.length * 7.2 + 28;
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const nodesRef = useRef<Node[]>([]);
  const packetsRef = useRef<Packet[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    function initNodes() {
      nodesRef.current = NODE_LABELS.map((label) => {
        const w = measureNodeWidth(label);
        const h = 28;
        return {
          x: Math.random() * (width - w - 40) + w / 2 + 20,
          y: Math.random() * (height - h - 40) + h / 2 + 20,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          label,
          w,
          h,
          opacity: Math.random() * 0.4 + 0.2,
          targetOpacity: Math.random() * 0.4 + 0.2,
          pulsePhase: Math.random() * Math.PI * 2,
        };
      });
    }

    function spawnPackets() {
      const nodes = nodesRef.current;
      if (nodes.length < 2) return;
      while (packetsRef.current.length < 10) {
        const fromIdx = Math.floor(Math.random() * nodes.length);
        let toIdx = Math.floor(Math.random() * nodes.length);
        while (toIdx === fromIdx) toIdx = Math.floor(Math.random() * nodes.length);
        packetsRef.current.push({
          fromIdx,
          toIdx,
          progress: Math.random(),
          speed: 0.0015 + Math.random() * 0.002,
          opacity: 0,
        });
      }
    }

    initNodes();
    spawnPackets();

    let lastTime = 0;
    function draw(time: number) {
      const dt = time - lastTime;
      lastTime = time;
      if (!canvas || !ctx) return;

      ctx.clearRect(0, 0, width, height);

      const nodes = nodesRef.current;
      const packets = packetsRef.current;

      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        node.pulsePhase += 0.008;

        if (node.x - node.w / 2 < 10) { node.x = 10 + node.w / 2; node.vx *= -1; }
        if (node.x + node.w / 2 > width - 10) { node.x = width - 10 - node.w / 2; node.vx *= -1; }
        if (node.y - node.h / 2 < 10) { node.y = 10 + node.h / 2; node.vy *= -1; }
        if (node.y + node.h / 2 > height - 10) { node.y = height - 10 - node.h / 2; node.vy *= -1; }

        if (Math.random() < 0.003) {
          node.targetOpacity = Math.random() * 0.45 + 0.15;
        }
        node.opacity += (node.targetOpacity - node.opacity) * 0.02;
      });

      const MAX_CONN_DIST = Math.min(width, height) * 0.42;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_CONN_DIST) {
            const alpha = (1 - dist / MAX_CONN_DIST) * 0.12;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(74, 112, 160, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      packets.forEach((pkt, idx) => {
        pkt.progress += pkt.speed;
        if (pkt.progress >= 1) {
          pkt.progress = 0;
          pkt.fromIdx = pkt.toIdx;
          let next = Math.floor(Math.random() * nodes.length);
          while (next === pkt.fromIdx) next = Math.floor(Math.random() * nodes.length);
          pkt.toIdx = next;
          pkt.speed = 0.0015 + Math.random() * 0.002;
        }
        pkt.opacity = Math.min(1, pkt.opacity + 0.05);

        const from = nodes[pkt.fromIdx];
        const to = nodes[pkt.toIdx];
        const px = from.x + (to.x - from.x) * pkt.progress;
        const py = from.y + (to.y - from.y) * pkt.progress;

        const dist = Math.sqrt((to.x - from.x) ** 2 + (to.y - from.y) ** 2);
        if (dist < MAX_CONN_DIST) {
          const fade = Math.sin(pkt.progress * Math.PI);
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(74, 112, 160, ${fade * 0.75 * pkt.opacity})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(74, 112, 160, ${fade * 0.15 * pkt.opacity})`;
          ctx.fill();
        }
      });

      nodes.forEach((node) => {
        const pulse = Math.sin(node.pulsePhase) * 0.08 + 0.92;
        const finalOpacity = node.opacity * pulse;

        const rx = node.x - node.w / 2;
        const ry = node.y - node.h / 2;
        const r = 6;

        ctx.beginPath();
        ctx.moveTo(rx + r, ry);
        ctx.lineTo(rx + node.w - r, ry);
        ctx.quadraticCurveTo(rx + node.w, ry, rx + node.w, ry + r);
        ctx.lineTo(rx + node.w, ry + node.h - r);
        ctx.quadraticCurveTo(rx + node.w, ry + node.h, rx + node.w - r, ry + node.h);
        ctx.lineTo(rx + r, ry + node.h);
        ctx.quadraticCurveTo(rx, ry + node.h, rx, ry + node.h - r);
        ctx.lineTo(rx, ry + r);
        ctx.quadraticCurveTo(rx, ry, rx + r, ry);
        ctx.closePath();

        ctx.fillStyle = `rgba(255, 255, 255, ${finalOpacity * 0.04})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(74, 112, 160, ${finalOpacity * 0.35})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = `500 10.5px 'Inter', sans-serif`;
        ctx.fillStyle = `rgba(240, 237, 230, ${finalOpacity * 0.55})`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.label, node.x, node.y);
      });

      animRef.current = requestAnimationFrame(draw);
    }

    animRef.current = requestAnimationFrame(draw);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      initNodes();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 1 }}
    />
  );
}
