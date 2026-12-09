"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

const pageWidth = "mx-auto w-[92%] max-w-[1680px]";

function BrandMark() {
  return (
    <div className="relative flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center">
      <span className="absolute inset-0 rounded-full border border-accent/30" />
      <span className="absolute inset-[4px] rounded-full border border-accent/15" />
      <span className="absolute inset-[-3px] rounded-full border border-accent/20 rotate-[-32deg] scale-x-[1.25]" />
      <span className="absolute right-[-2px] top-[5px] h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(181,138,98,0.7)]" />
      <span className="relative text-[11px] font-semibold tracking-[-0.08em] text-foreground">
        AB
      </span>
    </div>
  );
}


function FooterSolarVisual({
  shouldReduceMotion,
}: {
  shouldReduceMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let particles: {
      x: number;
      y: number;
      size: number;
      alpha: number;
      phase: number;
      speed: number;
      color: string;
    }[] = [];

    const colors = [
      "227, 188, 145",
      "208, 170, 130",
      "201, 155, 109",
      "181, 138, 98",
      "230, 193, 155",
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const radius = 115 * Math.min(width / 520, 1);
      const cx = width / 2;
      const cy = height;

      particles = [];

      // PARTICLES FORMING THE SUN
      for (let i = 0; i < 850; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.sqrt(Math.random()) * radius;

        particles.push({
          x: cx + Math.cos(angle) * distance,
          y: cy + Math.sin(angle) * distance,
          size: Math.random() * 1.25 + 0.45,
          alpha: Math.random() * 0.55 + 0.3,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 1.2 + 0.3,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      // SMALL ATMOSPHERIC PARTICLES
      for (let i = 0; i < 65; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * (height - 20),
          size: Math.random() * 1.1 + 0.35,
          alpha: Math.random() * 0.35 + 0.1,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.7 + 0.2,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const radius = 115 * Math.min(width / 520, 1);
      const cx = width / 2;
      const cy = height;

      // SOFT SOLAR ATMOSPHERE
      const glow = ctx.createRadialGradient(
        cx,
        cy - radius * 0.25,
        radius * 0.1,
        cx,
        cy - radius * 0.25,
        radius * 2.1,
      );

      glow.addColorStop(0, "rgba(201, 155, 109, 0.12)");
      glow.addColorStop(0.45, "rgba(181, 138, 98, 0.055)");
      glow.addColorStop(1, "rgba(181, 138, 98, 0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // PARTICLES
      particles.forEach((particle, index) => {
        const isSunParticle = index < 850;

        const flicker = shouldReduceMotion
          ? 1
          : 0.72 +
            Math.sin(time * 0.0008 * particle.speed + particle.phase) * 0.28;

        const drift = shouldReduceMotion
          ? 0
          : Math.sin(time * 0.0003 + particle.phase) * 0.65;

        const alpha = particle.alpha * flicker;

        ctx.beginPath();
        ctx.arc(
          particle.x + drift,
          particle.y - (isSunParticle ? 0 : drift * 1.5),
          particle.size,
          0,
          Math.PI * 2,
        );

        ctx.fillStyle = `rgba(${particle.color}, ${alpha})`;
        ctx.fill();

        // OCCASIONAL SOFT PARTICLE GLOW
        if (isSunParticle && particle.size > 1.25) {
          ctx.beginPath();
          ctx.arc(
            particle.x + drift,
            particle.y,
            particle.size * 2.5,
            0,
            Math.PI * 2,
          );

          ctx.fillStyle = `rgba(${particle.color}, ${alpha * 0.12})`;
          ctx.fill();
        }
      });
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    if (shouldReduceMotion) {
      draw(0);
    } else {
      const animate = (time: number) => {
        draw(time);
        animationFrame = requestAnimationFrame(animate);
      };

      animationFrame = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-1/2 hidden h-[220px] w-[520px] -translate-x-1/2 overflow-hidden lg:block"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}


export default function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* HEADER */}
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[76px] transition-all duration-300 ${
          scrolled
            ? "border-b border-border/70 bg-background/85 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl"
            : "border-b border-transparent bg-background/60 backdrop-blur-md"
        }`}
      >
        <div
          className={`${pageWidth} relative flex h-full items-center justify-between`}
        >
          {/* BRAND */}
          <Link
            href="/"
            aria-label="Aditya Bhatt - Home"
            className="relative z-10 flex shrink-0 items-center gap-3"
          >
            <BrandMark />
            <span className="text-sm font-medium tracking-wide text-foreground">
              Aditya Bhatt
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative py-2 text-[13px] transition-colors duration-300 ${
                    isActive
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition-all duration-300 ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP CTA */}
          <Link
            href="/contact"
            className="hidden shrink-0 items-center gap-2 rounded-full border border-accent/40 bg-accent/[0.06] px-5 py-2.5 text-[13px] font-medium text-foreground transition-all duration-300 hover:border-accent hover:bg-accent hover:text-background md:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent/50 hover:text-accent md:hidden"
          >
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="absolute inset-x-0 top-[76px] border-b border-border bg-background/95 shadow-xl backdrop-blur-xl md:hidden"
            >
              <nav className={`${pageWidth} flex flex-col py-5`}>
                {navItems.map((item, index) => {
                  const isActive = pathname === item.href;

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.045 }}
                    >
                      <Link
                        href={item.href}
                        className={`flex items-center justify-between py-3.5 text-sm transition-colors ${
                          isActive
                            ? "text-accent"
                            : "text-foreground hover:text-accent"
                        }`}
                      >
                        {item.label}

                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="mt-4 border-t border-border/60 pt-5">
                  <Link
                    href="/contact"
                    className="flex items-center justify-between rounded-full border border-accent/40 bg-accent/[0.06] px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-background"
                  >
                    Let&apos;s talk
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* PAGE CONTENT */}
      <main className="flex-1 pt-[76px]">{children}</main>

      {/* FOOTER */}
      <footer className="relative isolate overflow-hidden bg-background">
        {/* HALF SUN — FOOTER ATMOSPHERE */}
        <FooterSolarVisual shouldReduceMotion={!!shouldReduceMotion} />

        <div className={`${pageWidth} relative py-8 md:py-9`}>
          {/* TOP ROW */}
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-center sm:text-left">
            <Link
              href="/"
              className="group flex w-fit flex-col items-center gap-3 sm:flex-row"
              aria-label="Aditya Bhatt - Home"
            >
              <BrandMark />

              <div>
                <p className="text-sm font-medium tracking-wide text-foreground transition-colors group-hover:text-accent">
                  Aditya Bhatt
                </p>
                <p className="mt-1 text-[11px] tracking-wide text-muted-foreground">
                  Backend / Full-stack developer
                </p>
              </div>
            </Link>

            <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs transition-colors duration-300 ${
                    pathname === item.href
                      ? "text-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* BOTTOM ROW */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:items-center sm:text-left">
            <p className="text-[11px] text-muted-foreground">
              © {new Date().getFullYear()} Aditya Bhatt. All rights reserved.
            </p>

            <p className="text-[11px] tracking-wide text-muted-foreground">
              PHP <span className="px-1 text-accent/50">·</span>
              Laravel <span className="px-1 text-accent/50">·</span>
              React <span className="px-1 text-accent/50">·</span>
              Next.js
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
