import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "@/lib/hooks";

type P = { x: number; y: number; z: number; hue: number; r: number; phase: number };

/**
 * Лёгкая «3D-сеть» на canvas: точки в объёме, которые медленно вращаются
 * и соединяются линиями. Никаких тяжёлых зависимостей, пауза вне экрана,
 * статичный кадр при prefers-reduced-motion.
 */
export default function NetworkCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { ref: wrapRef, inView } = useInView<HTMLDivElement>({ threshold: 0.05 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let points: P[] = [];
    let visible = inView;
    let last = performance.now();
    let rot = 0;

    const COUNT = window.innerWidth < 640 ? 40 : window.innerWidth < 1024 ? 58 : 76;

    const build = () => {
      points = [];
      for (let i = 0; i < COUNT; i++) {
        // точки внутри сферы — получается объёмное «облако»
        const u = Math.random() * 2 - 1;
        const theta = Math.random() * Math.PI * 2;
        const s = Math.sqrt(1 - u * u);
        const rad = 0.55 + Math.random() * 0.45;
        points.push({
          x: s * Math.cos(theta) * rad,
          y: u * rad * 0.82,
          z: s * Math.sin(theta) * rad,
          hue: Math.random() < 0.22 ? 1 : Math.random() < 0.5 ? 0 : 2,
          r: 0.8 + Math.random() * 1.8,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.44;
      const fov = 2.6;

      ctx.clearRect(0, 0, width, height);

      const sinR = Math.sin(rot);
      const cosR = Math.cos(rot);
      const projected: { x: number; y: number; depth: number; hue: number; r: number }[] = [];

      for (const p of points) {
        const x = p.x * cosR - p.z * sinR;
        const z = p.x * sinR + p.z * cosR;
        const depth = fov / (fov + z);
        const breathe = reduced ? 1 : 1 + Math.sin(t * 0.0008 + p.phase) * 0.06;
        const px = cx + x * scale * depth * breathe;
        const py = cy + p.y * scale * depth * breathe;
        projected.push({ x: px, y: py, depth, hue: p.hue, r: p.r });
      }

      // связи
      const maxDist = Math.min(width, height) * 0.16;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d > maxDist) continue;
          const alpha = (1 - d / maxDist) * 0.32 * Math.min(a.depth, b.depth);
          ctx.strokeStyle = `rgba(139,123,255,${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.7 * Math.min(a.depth, b.depth);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // точки
      for (const p of projected) {
        const col =
          p.hue === 1 ? "rgba(54,201,242," : p.hue === 0 ? "rgba(139,123,255," : "rgba(245,246,255,";
        const alpha = (0.28 + (p.depth - 0.55) * 0.75).toFixed(3);
        const r = p.r * p.depth;
        if (p.hue !== 2) {
          ctx.beginPath();
          ctx.fillStyle = `${col}${(Number(alpha) * 0.18).toFixed(3)})`;
          ctx.arc(p.x, p.y, r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.fillStyle = `${col}${alpha})`;
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if (visible) {
        rot += dt * 0.00006;
        draw(now);
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    build();
    draw(performance.now());

    if (reduced) return;

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);

    const onVis = () => {
      visible = inView && !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [inView, reduced]);

  return (
    <div ref={wrapRef} className={className}>
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
    </div>
  );
}
