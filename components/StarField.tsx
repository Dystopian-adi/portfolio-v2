"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { visibleLoop } from "@/lib/visible-loop";

/** Background stars that lean towards the pointer. Fills its parent. */
export default function StarField({ count = 230 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    const pointer = { x: 0, y: 0, active: false };
    const stars = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      dx: 0,
      dy: 0,
      size: Math.random() * 1.2 + 0.3,
      alpha: Math.random() * 0.45 + 0.15,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (time = 0) => {
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const x = star.x * width;
        const y = star.y * height;
        let tx = 0;
        let ty = 0;

        if (pointer.active) {
          const distance = Math.hypot(pointer.x - x, pointer.y - y);
          const pull = Math.max(0, 1 - distance / 220) * 0.35;
          tx = (pointer.x - x) * pull;
          ty = (pointer.y - y) * pull;
        }

        // Ease towards the target, and back home when the pointer leaves
        star.dx += (tx - star.dx) * 0.05;
        star.dy += (ty - star.dy) * 0.05;

        const flicker = 0.8 + Math.sin(time * 0.001 + star.phase) * 0.2;
        ctx.fillStyle = `rgba(208,170,130,${star.alpha * flicker})`;
        ctx.beginPath();
        ctx.arc(x + star.dx, y + star.dy, star.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };
    const leave = () => {
      pointer.active = false;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let stop: (() => void) | undefined;
    if (!reduceMotion) {
      stop = visibleLoop(canvas, draw);
      window.addEventListener("pointermove", move);
      document.documentElement.addEventListener("pointerleave", leave);
    }

    return () => {
      stop?.();
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [count, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
}
