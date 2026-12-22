"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import { visibleLoop } from "@/lib/visible-loop";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  hot: boolean;
};

const SHIP_WIDTH = 76;
const ENGINE_OFFSET = 62; // from the ship's nose back to its engines

/**
 * A ship that flies along a line as `progress` (0 to 1, already smoothed)
 * changes. Thrust, flame length, tilt and the ember trail respond to how fast
 * you scroll, and it bursts into sparks when it arrives.
 */
export default function ScrollShip({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const velocity = useVelocity(progress);
  const thrust = useSpring(
    useTransform(velocity, (v) => Math.min(1, Math.abs(v) / 1.1)),
    { stiffness: 90, damping: 18 },
  );
  const tilt = useSpring(
    useTransform(velocity, (v) => Math.max(-7, Math.min(7, v * 4))),
    { stiffness: 80, damping: 14 },
  );

  const left = useTransform(progress, (v) => `${v * 100}%`);
  const flameLength = useTransform(thrust, [0, 1], [0.55, 1.5]);
  const glowOpacity = useTransform(thrust, [0, 1], [0.25, 0.95]);
  const spotOpacity = useTransform(thrust, [0, 1], [0.55, 1]);
  const parked = useTransform(progress, [0.9, 1], [1, 0.2]);
  const ringA = useTransform(progress, [0.94, 1], [0, 1]);
  const ringB = useTransform(progress, [0.965, 1], [0, 1]);
  const ringAOpacity = useTransform(ringA, [0, 0.5, 1], [0, 0.8, 0.3]);
  const ringBOpacity = useTransform(ringB, [0, 0.5, 1], [0, 0.6, 0.2]);
  const ringAScale = useTransform(ringA, [0, 1], [0.3, 2.4]);
  const ringBScale = useTransform(ringB, [0, 1], [0.3, 3.4]);

  // Ember trail and arrival burst
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let last = 0;
    let carry = 0;
    let burst = false;
    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const emit = (
      x: number,
      y: number,
      speed: number,
      life: number,
      hot: boolean,
    ) => {
      const angle = Math.random() * Math.PI * 2;
      const s = Math.random() * speed;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * s - 6,
        vy: Math.sin(angle) * s,
        life: 0,
        max: life * (0.6 + Math.random() * 0.8),
        size: 0.6 + Math.random() * 1.2,
        hot,
      });
    };

    const frame = (time: number) => {
      const dt = Math.min((time - last) / 1000 || 0.016, 0.05);
      last = time;
      const p = progress.get();
      const t = thrust.get();
      const shipX = p * width;

      // Sparks stream off the engines, more of them the faster you scroll
      carry += (0.2 + t * 2.6) * dt * 60;
      while (carry >= 1) {
        carry -= 1;
        emit(
          shipX - ENGINE_OFFSET,
          height / 2 + (Math.random() - 0.5) * 6,
          16 + t * 26,
          1.3,
          false,
        );
      }

      if (!burst && p > 0.985) {
        burst = true;
        for (let i = 0; i < 46; i++)
          emit(width - 2, height / 2, 190, 1.1, true);
      } else if (burst && p < 0.9) {
        burst = false;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      for (let i = particles.length - 1; i >= 0; i--) {
        const q = particles[i];
        q.life += dt;
        if (q.life >= q.max) {
          particles.splice(i, 1);
          continue;
        }
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.vy *= 0.985;
        const a = (1 - q.life / q.max) * (q.hot ? 0.95 : 0.7);
        ctx.fillStyle = q.hot
          ? `rgba(255,226,170,${a})`
          : `rgba(240,170,110,${a})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, q.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    const stop = visibleLoop(canvas, frame);

    return () => {
      stop();
      observer.disconnect();
    };
  }, [progress, thrust]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-px left-0 z-10 hidden h-px w-full md:block"
    >
      {/* Light cast on the columns below, following the ship */}
      <motion.div
        style={{ left, opacity: spotOpacity }}
        className="absolute top-0 h-[190px] w-[380px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_0%,rgba(226,177,122,0.2),transparent_70%)] mix-blend-screen"
      />

      {/* Ember trail, brightest at the ship and fading behind it */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-0 origin-left bg-gradient-to-r from-transparent via-accent/60 to-accent"
      />
      <motion.div
        style={{ scaleX: progress }}
        className="absolute -inset-y-[2px] inset-x-0 origin-left bg-gradient-to-r from-transparent to-accent/40 blur-[3px]"
      />

      <canvas
        ref={canvasRef}
        className="absolute left-0 top-1/2 h-[90px] w-full -translate-y-1/2"
      />

      {/* Arrival rings, centred on the top-right corner where the line ends */}
      {[
        { o: ringAOpacity, s: ringAScale },
        { o: ringBOpacity, s: ringBScale },
      ].map((ring, i) => (
        <div
          key={i}
          className="absolute right-0 top-1/2 h-7 w-7 -translate-y-1/2 translate-x-1/2"
        >
          <motion.span
            style={{ opacity: ring.o, scale: ring.s }}
            className="block h-full w-full rounded-full border border-accent"
          />
        </div>
      ))}

      {/* Positioning, tilt and float live on separate elements, so none overrides another */}
      <motion.div style={{ left }} className="absolute top-1/2">
        <div
          style={{
            transform: `translate(-${((SHIP_WIDTH - 6) / SHIP_WIDTH) * 100}%, -50%)`,
          }}
        >
          <motion.div
            style={{ rotate: tilt }}
            animate={{ y: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg
              width={SHIP_WIDTH}
              height="26"
              viewBox="-16 0 88 30"
              fill="none"
              style={{
                filter: "drop-shadow(0 0 6px rgba(226,177,122,0.45))",
                overflow: "visible",
              }}
            >
              <defs>
                <linearGradient
                  id="scrollship-hull"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#F2E4D0" />
                  <stop offset="55%" stopColor="#B9A58D" />
                  <stop offset="100%" stopColor="#6E5B4A" />
                </linearGradient>
                <linearGradient
                  id="scrollship-flame"
                  x1="1"
                  y1="0"
                  x2="0"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#FFF1CF" />
                  <stop offset="45%" stopColor="#E2B17A" />
                  <stop offset="100%" stopColor="#B57E4E" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="scrollship-glow">
                  <stop offset="0%" stopColor="#FFD9A0" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#E2B17A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Engine bloom and flames, driven by scroll speed */}
              <motion.g style={{ opacity: parked }}>
                <motion.ellipse
                  cx="4"
                  cy="15"
                  rx="16"
                  ry="9"
                  fill="url(#scrollship-glow)"
                  style={{ opacity: glowOpacity }}
                />
                <motion.g
                  style={{
                    scaleX: flameLength,
                    transformBox: "fill-box",
                    transformOrigin: "right center",
                  }}
                >
                  {[12.5, 17.5].map((y, i) => (
                    <motion.path
                      key={y}
                      d={`M9 ${y - 1.5} L-13 ${y} L9 ${y + 1.5} Z`}
                      fill="url(#scrollship-flame)"
                      style={{
                        transformBox: "fill-box",
                        transformOrigin: "right center",
                      }}
                      animate={{
                        scaleX: [0.8, 1.2, 0.85],
                        opacity: [0.75, 1, 0.8],
                      }}
                      transition={{
                        duration: 0.35 + i * 0.1,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </motion.g>
              </motion.g>

              {/* Wings */}
              <path
                d="M26 10 L34 1.5 L42 1.5 L38 9.5 Z"
                fill="#8A6A4E"
                stroke="#E2B17A"
                strokeWidth="0.6"
              />
              <path
                d="M26 20 L34 28.5 L42 28.5 L38 20.5 Z"
                fill="#8A6A4E"
                stroke="#E2B17A"
                strokeWidth="0.6"
              />

              {/* Engine pods */}
              <rect
                x="8"
                y="10.5"
                width="10"
                height="4"
                rx="2"
                fill="#5A4636"
                stroke="#E2B17A"
                strokeWidth="0.5"
              />
              <rect
                x="8"
                y="15.5"
                width="10"
                height="4"
                rx="2"
                fill="#5A4636"
                stroke="#E2B17A"
                strokeWidth="0.5"
              />

              {/* Hull and cockpit */}
              <path
                d="M14 15 L24 10 L50 9 L68 15 L50 21 L24 20 Z"
                fill="url(#scrollship-hull)"
                stroke="#E2B17A"
                strokeWidth="0.6"
              />
              <path
                d="M47 12 L58 13.6 Q60.5 15 58 16.4 L47 18 Q44 15 47 12 Z"
                fill="#9FD3F2"
                opacity="0.9"
              />
              <path
                d="M24 15 H44"
                stroke="#6E5B4A"
                strokeWidth="0.6"
                opacity="0.6"
              />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
