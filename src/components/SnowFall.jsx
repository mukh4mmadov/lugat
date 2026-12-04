import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const QUIET = /^\/(topik\/[^/]+$|topik\/(practice|result)|speaking|topic\/[^/]+\/(quiz|dictation|writing|listening)|units\/[^/]+\/[^/]+\/study)/;

export default function SnowFall() {
  const canvas = useRef(null);
  const { pathname } = useLocation();
  const quiet = QUIET.test(pathname);

  useEffect(() => {
    const node = canvas.current;
    if (!node || quiet) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const ctx = node.getContext("2d");
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      node.width = Math.round(width * ratio);
      node.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();

    const count = width < 640 ? 28 : 64;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.4,
      speed: 0.35 + Math.random() * 0.9,
      drift: Math.random() * Math.PI * 2,
      sway: 0.2 + Math.random() * 0.6,
      alpha: 0.35 + Math.random() * 0.5,
    }));

    const draw = (time) => {
      frame = requestAnimationFrame(draw);
      if (time - last < 28) return;
      const step = Math.min((time - last) / 16.7, 3);
      last = time;
      ctx.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        flake.y += flake.speed * step;
        flake.drift += 0.012 * step;
        flake.x += Math.sin(flake.drift) * flake.sway * step;
        if (flake.y > height + 6) {
          flake.y = -6;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 6) flake.x = -6;
        if (flake.x < -6) flake.x = width + 6;
        ctx.globalAlpha = flake.alpha;
        ctx.fillStyle = "#EAF2FF";
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const run = () => {
      cancelAnimationFrame(frame);
      if (document.visibilityState === "visible") frame = requestAnimationFrame(draw);
    };

    run();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", run);
    };
  }, [quiet]);

  if (quiet) return null;
  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
