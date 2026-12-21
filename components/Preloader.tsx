"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const orbits = [
  {
    size: "72%",
    rotate: -24,
    duration: 13,
    delay: 0.2,
    planetSize: 7,
    color: "#D7A477",
    distance: 0,
  },
  {
    size: "100%",
    rotate: 38,
    duration: 19,
    delay: 0.5,
    planetSize: 5,
    color: "#E8C49B",
    distance: 1,
  },
  {
    size: "128%",
    rotate: -12,
    duration: 27,
    delay: 0.8,
    planetSize: 9,
    color: "#A96F48",
    distance: 2,
  },
];

const stars = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 37.7 + 11) % 100}%`,
  top: `${(i * 61.3 + 7) % 100}%`,
  delay: (i % 9) * 0.35,
  duration: 2.5 + (i % 5),
  size: i % 7 === 0 ? 2 : 1,
}));

type SunFrame = {
  x: number;
  y: number;
  size: number;
};

type SunFlight = {
  from: SunFrame;
  to: SunFrame;
};

export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [sunFlight, setSunFlight] = useState<SunFlight | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Wait until the reduced-motion preference is resolved.
    if (prefersReducedMotion === null) return;
    if (prefersReducedMotion) return;

    const storageKey = "stellar-initialized";

    if (sessionStorage.getItem(storageKey)) return;

    setVisible(true);

    const start = Date.now();

    let readyTimeout: ReturnType<typeof setTimeout>;
    let exitTimeout: ReturnType<typeof setTimeout>;

    const finish = () => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, 5000 - elapsed);

      readyTimeout = setTimeout(() => {
        setReady(true);

        // Mark initialization only after the loader has actually completed.
        sessionStorage.setItem(storageKey, "true");

        // Let the solar handoff finish.
        exitTimeout = setTimeout(() => {
          setVisible(false);
        }, window.matchMedia("(min-width: 1024px)").matches ? 2050 : 950);
      }, remaining);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(readyTimeout);
      clearTimeout(exitTimeout);
    };
  }, [prefersReducedMotion]);

  // The overlay is in the DOM now, so the first-paint cover can go.
  useEffect(() => {
    if (visible) document.documentElement.classList.remove("preload");
  }, [visible]);

  useEffect(() => {
    if (!ready) return;

    const source = document.querySelector<HTMLElement>(
      "[data-stellar-loader-sun]",
    );

    const canvas = document.querySelector<HTMLCanvasElement>(
      "[data-solar-hero-canvas]",
    );

    if (!source || !canvas) return;

    const sourceRect = source.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();

    if (canvasRect.width === 0 || canvasRect.height === 0) return;

    const heroSunSize = Math.min(canvasRect.height, 560) * 0.58;

    setSunFlight({
      from: {
        x: sourceRect.left + sourceRect.width / 2,
        y: sourceRect.top + sourceRect.height / 2,
        size: sourceRect.width,
      },
      to: {
        x: canvasRect.left + canvasRect.width * 0.76,
        y: canvasRect.top + canvasRect.height / 2,
        size: heroSunSize,
      },
    });
  }, [ready]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="stellar-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="pointer-events-auto fixed inset-0 z-[9999] isolate flex items-center justify-center overflow-hidden bg-[#07080B]"
        >
          {/* DEEP SPACE BACKGROUND */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 48%, rgba(181,126,78,0.09), transparent 42%), radial-gradient(ellipse at 50% 100%, rgba(92,54,34,0.08), transparent 55%)",
            }}
          />

          {/* DISTANT STARS */}
          <div className="pointer-events-none absolute inset-0">
            {stars.map((star, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full bg-[#D9B99B]"
                style={{
                  left: star.left,
                  top: star.top,
                  width: star.size,
                  height: star.size,
                }}
                animate={{
                  opacity: [0.15, 0.8, 0.15],
                  scale: [0.7, 1.3, 0.7],
                }}
                transition={{
                  duration: star.duration,
                  delay: star.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {ready && sunFlight && (
            <motion.div
              initial={{ opacity: 0, scale: 0.65 }}
              animate={{
                opacity: [0, 0.48, 0],
                scale: [0.65, 1.8, 2.5],
              }}
              transition={{
                duration: 0.85,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                position: "fixed",
                left: sunFlight.from.x,
                top: sunFlight.from.y,
                width: sunFlight.from.size * 2.2,
                height: sunFlight.from.size * 2.2,
                translate: "-50% -50%",
                borderRadius: "50%",
                pointerEvents: "none",
                zIndex: 10000,
              }}
              className="bg-[radial-gradient(circle,rgba(255,225,180,0.34)_0%,rgba(226,177,122,0.16)_28%,rgba(181,126,78,0.06)_52%,transparent_72%)] blur-xl"
            />
          )}

          {sunFlight && (
            <motion.div
              initial={{
                left: sunFlight.from.x,
                top: sunFlight.from.y,
                width: sunFlight.from.size,
                height: sunFlight.from.size,
                opacity: 0,
              }}
              animate={{
                left: sunFlight.to.x,
                top: sunFlight.to.y,
                width: sunFlight.to.size,
                height: sunFlight.to.size,
                opacity: 1,
              }}
              transition={{
                left: {
                  duration: 1.5,
                  delay: 0.45,
                  ease: [0.65, 0, 0.25, 1],
                },
                top: {
                  duration: 1.5,
                  delay: 0.45,
                  ease: [0.65, 0, 0.25, 1],
                },
                width: {
                  duration: 1.5,
                  delay: 0.45,
                  ease: [0.65, 0, 0.25, 1],
                },
                height: {
                  duration: 1.5,
                  delay: 0.45,
                  ease: [0.65, 0, 0.25, 1],
                },
                opacity: {
                  duration: 0.3,
                  ease: "easeOut",
                },
              }}
              style={{
                position: "fixed",
                zIndex: 10001,
                translate: "-50% -50%",
                borderRadius: "50%",
                pointerEvents: "none",
              }}
              className="will-change-[left,top,width,height]"
            >
              {/* Outer corona */}
              <div className="absolute -inset-[35%] rounded-full bg-[radial-gradient(circle,rgba(226,177,122,0.3)_0%,rgba(181,126,78,0.13)_42%,transparent_72%)] blur-2xl" />

              {/* Inner atmospheric glow */}
              <div className="absolute -inset-[15%] rounded-full bg-[radial-gradient(circle,rgba(255,210,157,0.32)_0%,rgba(215,164,108,0.16)_48%,transparent_75%)] blur-xl" />

              {/* Solar surface */}
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_38%_35%,#FFE0AD_0%,#E8B477_22%,#C98750_52%,#75452F_82%,#39251F_100%)] shadow-[0_0_35px_12px_rgba(181,126,78,0.2),0_0_90px_30px_rgba(181,126,78,0.12)]" />

              {/* Bright centre */}
              <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(255,237,201,0.9),rgba(255,202,139,0.28)_55%,transparent_100%)] blur-sm" />
            </motion.div>
          )}

          {/* CENTRAL EXPERIENCE */}
          <motion.div
            animate={{ opacity: ready ? 0 : 1 }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="relative flex w-full flex-col items-center px-6"
          >
            {/* SOLAR SYSTEM */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, rotate: -8 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              transition={{
                opacity: { duration: 1.1, ease: "easeOut" },
                scale: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
                rotate: { duration: 1.8, ease: [0.16, 1, 0.3, 1] },
              }}
              className="relative mb-12 h-[260px] w-[260px] sm:h-[340px] sm:w-[340px]"
            >
              {/* ORBITAL PLANES */}
              {orbits.map((orbit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 1.2,
                    delay: 2.65 + i * 0.3,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    width: orbit.size,
                    height: orbit.size,
                    transform: `translate(-50%, -50%) rotate(${orbit.rotate}deg)`,
                  }}
                >
                  {/* ELLIPTICAL PATH */}
                  <div
                    className="absolute inset-0 rounded-full border"
                    style={{
                      borderColor:
                        i === 1
                          ? "rgba(181,126,78,0.20)"
                          : "rgba(181,126,78,0.12)",
                      transform: `scaleY(${i === 1 ? 0.48 : 0.58})`,
                    }}
                  />

                  {/* PLANETARY MOVEMENT */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: orbit.duration,
                      delay: orbit.delay,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0"
                  >
                    <span
                      className="absolute left-1/2 top-0 rounded-full"
                      style={{
                        width: orbit.planetSize,
                        height: orbit.planetSize,
                        background: orbit.color,
                        boxShadow: `0 0 12px ${orbit.color}99, 0 0 24px ${orbit.color}55`,
                        transform: "translate(-50%, -50%)",
                      }}
                    />
                  </motion.div>
                </motion.div>
              ))}

              {/* ORBITAL PARTICLES */}
              {[0, 1, 2, 3, 4, 5].map((particle) => (
                <motion.span
                  key={particle}
                  className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[#C18C5E]"
                  animate={{
                    x: [
                      Math.cos(particle) * 90,
                      Math.cos(particle + 1.5) * 115,
                      Math.cos(particle + 3) * 90,
                    ],
                    y: [
                      Math.sin(particle) * 55,
                      Math.sin(particle + 1.5) * 75,
                      Math.sin(particle + 3) * 55,
                    ],
                    opacity: [0.1, 0.75, 0.1],
                  }}
                  transition={{
                    duration: 7 + particle,
                    delay: particle * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}

              {/* CENTRAL STAR */}
              <div
                data-stellar-loader-sun
                className="absolute left-1/2 top-1/2 h-[82px] w-[82px] -translate-x-1/2 -translate-y-1/2 sm:h-[104px] sm:w-[104px]"
              >
                {/* OUTER CORONA */}
                <motion.div
                  initial={{ scale: 0.65, opacity: 0 }}
                  animate={{
                    scale: [0.75, 1.18, 1],
                    opacity: [0, 0.65, 0.4],
                  }}
                  transition={{
                    delay: 0.2,
                    duration: 2.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute -inset-14 rounded-full bg-[radial-gradient(circle,rgba(181,126,78,0.25)_0%,rgba(181,126,78,0.12)_42%,transparent_72%)] blur-xl"
                />

                {/* INNER CORONA */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{
                    opacity: [0, 0.7, 0.45],
                    scale: [0.7, 1.2, 1],
                  }}
                  transition={{
                    delay: 0.8,
                    duration: 2,
                    ease: "easeOut",
                  }}
                  className="absolute -inset-7 rounded-full bg-[radial-gradient(circle,rgba(255,204,143,0.22)_0%,rgba(215,164,108,0.12)_48%,transparent_75%)] blur-lg"
                />

                {/* PLASMA RING */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: [0.9, 1.06, 1],
                    rotate: 360,
                  }}
                  transition={{
                    opacity: { delay: 2.1, duration: 1 },
                    scale: { delay: 2.1, duration: 1.5 },
                    rotate: { duration: 32, repeat: Infinity, ease: "linear" },
                  }}
                  className="absolute -inset-7 rounded-full border border-[#D7A477]/25"
                  style={{
                    boxShadow:
                      "0 0 20px rgba(181,126,78,0.12), inset 0 0 20px rgba(181,126,78,0.12)",
                  }}
                />

                {/* SECOND PLASMA RING */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{
                    opacity: 1,
                    scale: [1.08, 0.96, 1.08],
                    rotate: -360,
                  }}
                  transition={{
                    opacity: { delay: 2.35, duration: 0.9 },
                    scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 24, repeat: Infinity, ease: "linear" },
                  }}
                  className="absolute -inset-4 rounded-full border border-dashed border-[#D7A477]/30"
                />

                {/* SOLAR SURFACE */}
                <motion.div
                  initial={{ scale: 0.94, opacity: 0.3 }}
                  animate={{
                    scale: [0.94, 1.02, 1],
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.25,
                    duration: 1.8,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute inset-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_32%_28%,#FFF4DF_0%,#F1CB98_15%,#D99A61_34%,#A45D35_62%,#4A281B_100%)] shadow-[0_0_24px_rgba(181,126,78,0.75),0_0_55px_rgba(181,126,78,0.4)]"
                >
                  {/* SURFACE PLASMA */}
                  <motion.div
                    animate={{
                      rotate: 360,
                      scale: [1, 1.12, 1],
                    }}
                    transition={{
                      rotate: {
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear",
                      },
                      scale: {
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }}
                    className="absolute -inset-8 rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(255,240,211,0.4),transparent,rgba(255,213,163,0.35),transparent)] blur-md"
                  />

                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_28%_25%,rgba(255,255,255,0.42),transparent_48%)]" />
                </motion.div>

                {/* ECLIPSE SILHOUETTE */}
                <motion.div
                  initial={{ x: "0%" }}
                  animate={{ x: ["0%", "-10%", "-115%"] }}
                  transition={{
                    delay: 0.55,
                    duration: 2.35,
                    times: [0, 0.35, 1],
                    ease: [0.65, 0, 0.35, 1],
                  }}
                  className="absolute -inset-[2%] z-10 rounded-full bg-[#07080B]"
                />

                {/* DIAMOND RING GLOW */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={{
                    opacity: [0, 0.9, 0],
                    scale: [0.2, 2.4, 0.8],
                  }}
                  transition={{
                    delay: 1.25,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    position: "absolute",
                    right: "4%",
                    top: "50%",
                    width: 28,
                    height: 28,
                    translate: "50% -50%",
                    zIndex: 12,
                    borderRadius: "50%",
                    pointerEvents: "none",
                  }}
                  className="bg-[radial-gradient(circle,rgba(255,245,220,0.95)_0%,rgba(255,211,154,0.5)_30%,rgba(181,126,78,0.12)_65%,transparent_100%)] blur-[2px]"
                />

                {/* DIAMOND RING — BRIGHT POINT */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0.2, 1.8, 0.5],
                  }}
                  transition={{
                    delay: 1.28,
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    position: "absolute",
                    right: "4%",
                    top: "50%",
                    width: 5,
                    height: 5,
                    translate: "50% -50%",
                    zIndex: 13,
                    borderRadius: "50%",
                    pointerEvents: "none",
                  }}
                  className="bg-[#FFF6DF] shadow-[0_0_8px_3px_rgba(255,230,185,0.9),0_0_24px_8px_rgba(215,164,108,0.6)]"
                />

                {/* CORONA FLARES */}
                {Array.from({ length: 8 }, (_, i) => (
                  <motion.span
                    key={i}
                    className="absolute left-1/2 top-1/2 origin-bottom rounded-full"
                    style={{
                      width: i % 2 === 0 ? 3 : 2,
                      height: 22 + (i % 4) * 7,
                      background:
                        "linear-gradient(to top, rgba(181,126,78,0.65), transparent)",
                      transform: `translate(-50%, -100%) rotate(${i * 45}deg)`,
                    }}
                    initial={{ opacity: 0 }}
                    animate={{
                      scaleY: [0.65, 1.35, 0.75],
                      opacity: [0.3, 0.85, 0.3],
                    }}
                    transition={{
                      duration: 2.5 + (i % 3),
                      delay: 2.4 + i * 0.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
            </motion.div>

            {/* BRAND IDENTITY */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 3.65,
                duration: 0.9,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-center"
            >
              <h1 className="text-3xl font-medium tracking-[0.28em] text-[#E8D8C5] sm:text-4xl">
                STELLAR<span className="text-[#B57E4E]">.</span>
              </h1>

              <p className="mt-3 font-mono text-[9px] tracking-[0.32em] text-[#8A8179] sm:text-[10px]">
                SYSTEM INITIALIZATION
              </p>
            </motion.div>

            {/* FOOTER */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 4.1,
                duration: 0.8,
                ease: "easeOut",
              }}
              className="absolute top-[calc(100%+65px)] flex w-full max-w-[400px] justify-between font-mono text-[8px] tracking-[0.15em] text-[#57545A]"
            >
              <span>ENGINEERED WITH INTENT</span>
              <span>01 / 01</span>
            </motion.div>
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
