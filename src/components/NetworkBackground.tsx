import { useRef, useEffect } from "react";
import { INK_COLORS } from "../constants/colors";

const NODE_COUNT = 300;
const CONNECTION_DIST = 180;
const CONNECTION_DIST_SQ = CONNECTION_DIST * CONNECTION_DIST;
const MOUSE_RADIUS = 160;
const MOUSE_RADIUS_SQ = MOUSE_RADIUS * MOUSE_RADIUS;
const MOUSE_FORCE = 0.03;
const MAX_SPEED = 1.0;

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  radius: number;
  colorIdx: number;
}

function initNodes(w: number, h: number): Node[] {
  const nodes: Node[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    nodes.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      radius: 2 + Math.random() * 6,
      colorIdx: Math.floor(Math.random() * INK_COLORS.length),
    });
  }
  return nodes;
}

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const nodesRef = useRef<Node[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let running = true;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (nodesRef.current.length === 0) {
        nodesRef.current = initNodes(canvas.width, canvas.height);
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouse = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    const onLeave = () => {
      mouseRef.current.x = -9999;
      mouseRef.current.y = -9999;
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    const onVisibility = () => {
      running = !document.hidden;
      if (running) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const animate = () => {
      if (!running) return;
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      const nodes = nodesRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      ctx.clearRect(0, 0, w, h);

      // Single pass: update positions and draw
      for (const n of nodes) {
        const dxMouse = mx - n.x;
        const dyMouse = my - n.y;
        const distSq = dxMouse * dxMouse + dyMouse * dyMouse;

        n.x += n.vx + Math.sin(Date.now() * 0.0003 + n.phase) * 0.06;
        n.y += n.vy + Math.cos(Date.now() * 0.0003 + n.phase) * 0.06;

        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        n.x = Math.max(0, Math.min(w, n.x));
        n.y = Math.max(0, Math.min(h, n.y));

        if (distSq < MOUSE_RADIUS_SQ) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / MOUSE_RADIUS) * MOUSE_FORCE;
          n.vx += (dxMouse / dist) * force;
          n.vy += (dyMouse / dist) * force;
        }

        const speedSq = n.vx * n.vx + n.vy * n.vy;
        if (speedSq > MAX_SPEED * MAX_SPEED) {
          const speed = Math.sqrt(speedSq);
          n.vx = (n.vx / speed) * MAX_SPEED;
          n.vy = (n.vy / speed) * MAX_SPEED;
        }
      }

      // Connections (O(N^2) but with squared-distance early exit)
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < CONNECTION_DIST_SQ) {
            const alpha = (1 - Math.sqrt(distSq) / CONNECTION_DIST) * 0.12;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(28, 27, 30, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw nodes (merged gradient + dot loops)
      for (const n of nodes) {
        const c = INK_COLORS[n.colorIdx];
        const r = n.radius;

        const gradient = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 1.8);
        gradient.addColorStop(0, `rgba(${c.r}, ${c.g}, ${c.b}, 0.45)`);
        gradient.addColorStop(0.35, `rgba(${c.r}, ${c.g}, ${c.b}, 0.2)`);
        gradient.addColorStop(1, `rgba(${c.r}, ${c.g}, ${c.b}, 0)`);
        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 1.8, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, r * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c.r}, ${c.g}, ${c.b}, 0.75)`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, 1, 0, Math.PI * 2);
        ctx.fillStyle = "#1C1B1E";
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0"
      style={{ pointerEvents: "none" }}
      role="img"
      aria-label="Animated particle network background representing solidarity connections"
    />
  );
}
