"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SolarVisual from "@/components/SolarVisual";

const STORAGE_KEY = "stellar-initialized";
const HANDOFF_AT = 1000; // eclipse 0.6s, then name 0.4s
const HANDOFF_MS = 600;

type Flight = { x: number; y: number };

export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [flight, setFlight] = useState<Flight | null>(null);
  const [heroHeight, setHeroHeight] = useState<number>();
  const sunRef = useRef<HTMLDivElement>(null);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {}
    setVisible(false);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Match the hero canvas height so both draw at identical positions.
    const hero = document
      .querySelector("[data-solar-hero-canvas]")
      ?.getBoundingClientRect();
    if (hero?.height) setHeroHeight(hero.height);
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;

    // The overlay is in the DOM now, so the first-paint cover can go.
    document.documentElement.classList.remove("preload");

    let canvas: HTMLElement | null = null;

    const handoff = setTimeout(() => {
      const sun = sunRef.current?.getBoundingClientRect();
      // The preloader renders its own SolarVisual, so skip that canvas.
      canvas =
        Array.from(
          document.querySelectorAll<HTMLElement>("[data-solar-hero-canvas]"),
        ).find((el) => !sunRef.current?.contains(el)) ?? null;
      const hero = canvas?.getBoundingClientRect();

      // No visible hero canvas (mobile, other pages): the overlay just fades.
      if (sun && canvas && hero && hero.width > 0 && hero.top < window.innerHeight) {
        canvas.style.opacity = "0"; // avoid showing two suns during the flight
        setFlight({
          x: hero.left + hero.width * 0.76 - (sun.left + sun.width / 2),
          y: hero.top + hero.height / 2 - (sun.top + sun.height / 2),
        });
      }
      setLeaving(true);
    }, HANDOFF_AT);

    const done = setTimeout(finish, HANDOFF_AT + HANDOFF_MS + 50);
    window.addEventListener("keydown", finish);

    return () => {
      clearTimeout(handoff);
      clearTimeout(done);
      if (canvas) canvas.style.opacity = "";
      window.removeEventListener("keydown", finish);
    };
  }, [visible, finish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          onClick={finish}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] flex cursor-pointer items-center justify-center overflow-hidden"
        >
          <motion.div
            aria-hidden="true"
            animate={{ opacity: leaving ? 0 : 1 }}
            transition={{ duration: HANDOFF_MS / 1000, ease: "easeIn" }}
            className="absolute inset-0 bg-[#07080B]"
          />

          {/* Same renderer and size as the hero, so the handoff only moves it */}
          <motion.div
            ref={sunRef}
            aria-hidden="true"
            animate={flight ?? { x: 0, y: 0 }}
            // Disappear at once, so it never overlaps the restored hero sun
            exit={{ opacity: 0, transition: { duration: 0 } }}
            style={heroHeight ? { height: heroHeight } : undefined}
            transition={{
              duration: HANDOFF_MS / 1000,
              ease: [0.65, 0, 0.25, 1],
            }}
            className="relative h-[min(100vw,100vh,700px)] w-full shrink-0"
          >
            <SolarVisual
              shouldReduceMotion={false}
              centerX={0.5}
            />
            {/* Eclipse disc: 0.58 = twice the canvas sun radius factor */}
            <motion.div
              initial={{ x: "-54%", y: "-50%", opacity: 1 }}
              animate={{ x: "-160%", y: "-50%", opacity: 0 }}
              transition={{
                duration: 0.6,
                ease: [0.65, 0, 0.35, 1],
                opacity: { delay: 0.35, duration: 0.25 },
              }}
              className="absolute left-1/2 top-1/2 h-[calc(min(100vw,100vh,560px)*0.6)] w-[calc(min(100vw,100vh,560px)*0.6)] rounded-full bg-[#07080B]"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: leaving ? 0 : 1, y: 0 }}
            transition={{ duration: 0.3, delay: leaving ? 0 : 0.6 }}
            className="absolute top-[calc(50%+min(100vw,100vh,560px)*0.42)] whitespace-nowrap text-5xl font-medium leading-none tracking-[-0.075em] text-foreground sm:text-6xl"
          >
            Aditya{" "}
            <span className="font-display font-normal italic text-accent">
              Bhatt.
            </span>
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
