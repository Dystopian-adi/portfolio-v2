"use client";

import { visibleLoop } from "@/lib/visible-loop";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import LightSweep from "@/components/LightSweep";
import SolarVisual from "@/components/SolarVisual";
import Link from "next/link";
import {
  Atom,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Terminal,
  Code2,
  Database,
  Layers3,
  Braces,
  Server,
  GitBranch,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Layout from "@/components/layout";
import ScrollShip from "@/components/ScrollShip";
import { site } from "@/lib/site";

const pageWidth = "mx-auto w-[92%] max-w-[1680px]";

const focusAreas = [
  {
    number: "01",
    icon: Code2,
    title: "Backend Engineering",
    description:
      "Building application logic, REST APIs, authentication, and maintainable backend systems.",
    technologies: ["PHP", "Laravel", "CodeIgniter"],
  },
  {
    number: "02",
    icon: Database,
    title: "Integrations & Data",
    description:
      "Connecting payment gateways, webhooks, messaging services, and relational databases.",
    technologies: ["Cashfree", "MySQL", "PostgreSQL"],
  },
  {
    number: "03",
    icon: Layers3,
    title: "Full-Stack Development",
    description:
      "Building complete product experiences with modern frontend tools and backend services.",
    technologies: ["React", "Next.js", "TypeScript"],
  },
];

const projects = [
  {
    index: "01",
    category: "Professional · Team contribution",
    title: "Micro Contributions",
    description:
      "Contributed to a Laravel donation platform covering donor workflows, recurring payments, payment webhooks, admin reporting, and communication integrations.",
    stack: ["Laravel 8", "Cashfree", "Twilio", "MySQL"],
  },
  {
    index: "02",
    category: "Personal · Completed",
    title: "Personal Finance OS",
    description:
      "A personal finance application for tracking transactions, budgets, recurring bills, savings goals, and projected balances.",
    stack: ["Laravel", "React", "TypeScript", "PostgreSQL"],
  },
  {
    index: "03",
    category: "Independent · Original idea",
    title: "Stokes Orchard",
    description:
      "An orchard inventory and dispatch system with barcode workflows, stock tracking, billing, and physical weighing-scale integration.",
    stack: ["PHP", "MySQL", "jQuery", "Python"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function MobileSolarVisual({
  shouldReduceMotion,
}: {
  shouldReduceMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let time = 0;

    const particles: {
      angle: number;
      distance: number;
      size: number;
      alpha: number;
      speed: number;
      phase: number;
      turbulence: number;
    }[] = [];

    const stars: {
      x: number;
      y: number;
      size: number;
      alpha: number;
      phase: number;
    }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();


    // Solar surface particles
    for (let i = 0; i < 1100; i++) {
      particles.push({
        angle: Math.random() * Math.PI * 2,
        distance: Math.sqrt(Math.random()),
        size: Math.random() * 1.5 + 0.35,
        alpha: Math.random() * 0.55 + 0.3,
        speed: Math.random() * 0.3 + 0.05,
        phase: Math.random() * Math.PI * 2,
        turbulence: Math.random() * 2.5,
      });
    }

    // Full-section atmospheric particles
    for (let i = 0; i < 230; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() * 1.15 + 0.2,
        alpha: Math.random() * 0.38 + 0.08,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!shouldReduceMotion) {
        time += 0.006;
      }

      // Perfect quarter sun: centre at bottom-right corner
      const radius = Math.min(width, height) * 0.34;
      const cx = width;
      const cy = height;

      // Atmospheric glow
      const atmosphere = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.1,
        cx,
        cy,
        radius * 3.1,
      );

      atmosphere.addColorStop(0, "rgba(181,138,98,0.38)");
      atmosphere.addColorStop(0.3, "rgba(181,138,98,0.23)");
      atmosphere.addColorStop(0.6, "rgba(181,138,98,0.11)");
      atmosphere.addColorStop(1, "rgba(181,138,98,0)");

      ctx.fillStyle = atmosphere;
      ctx.fillRect(0, 0, width, height);

      // Radial solar corona with stronger outward rays
      ctx.save();
      ctx.translate(cx, cy);

      for (let i = 0; i < 300; i++) {
        const angle = (i / 300) * Math.PI * 2 + time * 0.012;

        const variation =
          Math.sin(i * 2.17) * 0.035 + Math.cos(i * 0.73) * 0.025;

        const inner = radius * (0.94 + variation);

        const rayVariation = 0.5 + 0.5 * Math.sin(i * 1.91 + time * 0.7);

        const rayLength = radius * (0.09 + rayVariation * 0.13);

        const outer = inner + rayLength;

        const brightness = 0.2 + rayVariation * 0.24;

        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);

        ctx.strokeStyle = `rgba(208,170,130,${
          0.22 + Math.sin(i * 1.8) * 0.08
        })`;
        ctx.lineWidth = i % 5 === 0 ? 1.15 : 0.75;
        ctx.stroke();
      }

      // A few longer, brighter solar rays
      for (let i = 0; i < 48; i++) {
        const angle = (i / 48) * Math.PI * 2 + time * 0.008;

        const inner = radius * 0.96;
        const outer = radius * (1.18 + Math.sin(i * 2.4 + time) * 0.07);

        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);

        ctx.strokeStyle = `rgba(208,170,130,${
          0.16 + Math.sin(i * 1.8) * 0.07
        })`;

        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      ctx.restore();

      // Solar surface particles
      for (const particle of particles) {
        const angle = particle.angle + time * particle.speed * 0.08;

        const surfaceWave =
          Math.sin(time * 1.2 + particle.phase) * particle.turbulence;

        const particleRadius = radius * particle.distance + surfaceWave;

        const x = cx + Math.cos(angle) * particleRadius;
        const y = cy + Math.sin(angle) * particleRadius;

        const flicker = 0.75 + Math.sin(time * 2 + particle.phase) * 0.25;

        const alpha = particle.alpha * flicker;

        ctx.beginPath();
        ctx.arc(x, y, particle.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(208,170,130,${alpha})`;
        ctx.fill();
      }

      // Atmospheric particles across the entire hero
      for (const star of stars) {
        const flicker = 0.65 + Math.sin(time * 1.4 + star.phase) * 0.35;

        const driftX = Math.sin(time * 0.18 + star.phase) * 2;

        const driftY = Math.cos(time * 0.14 + star.phase) * 2;

        ctx.beginPath();
        ctx.arc(
          star.x * width + driftX,
          star.y * height + driftY,
          star.size,
          0,
          Math.PI * 2,
        );

        ctx.fillStyle = `rgba(208,170,130,${star.alpha * flicker})`;

        ctx.fill();
      }
    };

    // Resizing clears the canvas, so redraw the still frame.
    const observer = new ResizeObserver(() => {
      resize();
      if (shouldReduceMotion) draw();
    });
    observer.observe(canvas);

    draw();
    const stopLoop = shouldReduceMotion ? undefined : visibleLoop(canvas, draw);

    return () => {
      stopLoop?.();
      observer.disconnect();
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}

function DeveloperOrbit({
  shouldReduceMotion,
}: {
  shouldReduceMotion: boolean;
}) {
  const technologies = [
    { name: "PHP", icon: Code2, x: 13, y: 34, size: 54 },
    { name: "Laravel", icon: Layers3, x: 77, y: 17, size: 66 },
    { name: "React", icon: Atom, x: 91, y: 56, size: 54 },
    { name: "Next.js", icon: Terminal, x: 74, y: 84, size: 62 },
    { name: "TypeScript", icon: Braces, x: 44, y: 93, size: 54 },
    { name: "MySQL", icon: Database, x: 8, y: 67, size: 60 },
    { name: "Docker", icon: Server, x: 30, y: 12, size: 48 },
    { name: "Git", icon: GitBranch, x: 51, y: 5, size: 44 },
  ];

  const stars = [
    { x: 18, y: 8, size: 2 },
    { x: 91, y: 12, size: 2 },
    { x: 95, y: 82, size: 3 },
    { x: 20, y: 91, size: 2 },
    { x: 56, y: 19, size: 2 },
    { x: 38, y: 76, size: 2 },
    { x: 4, y: 43, size: 2 },
    { x: 85, y: 39, size: 2 },
    { x: 61, y: 96, size: 2 },
  ];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[600px]">
      {/* AMBIENT LIGHT */}
      <div
        aria-hidden="true"
        className="absolute inset-[15%] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(181,138,98,0.17) 0%, rgba(181,138,98,0.055) 45%, transparent 72%)",
        }}
      />

      {/* ORBIT PATHS */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        {/* Wide tilted orbit */}
        <ellipse
          cx="250"
          cy="250"
          rx="218"
          ry="108"
          transform="rotate(-25 250 250)"
          stroke="rgba(181,138,98,0.42)"
          strokeWidth="1"
        />

        {/* Tall tilted orbit */}
        <ellipse
          cx="250"
          cy="250"
          rx="174"
          ry="190"
          transform="rotate(34 250 250)"
          stroke="rgba(181,138,98,0.32)"
          strokeWidth="1"
        />

        {/* Inner orbit */}
        <ellipse
          cx="250"
          cy="250"
          rx="124"
          ry="82"
          transform="rotate(72 250 250)"
          stroke="rgba(181,138,98,0.28)"
          strokeWidth="1"
        />

        {/* Wide shallow orbit */}
        <ellipse
          cx="250"
          cy="250"
          rx="215"
          ry="66"
          transform="rotate(7 250 250)"
          stroke="rgba(181,138,98,0.24)"
          strokeWidth="1"
          strokeDasharray="3 7"
        />

        {/* Additional broken orbital arc */}
        <ellipse
          cx="250"
          cy="250"
          rx="145"
          ry="155"
          transform="rotate(-48 250 250)"
          stroke="rgba(181,138,98,0.16)"
          strokeWidth="1"
          strokeDasharray="2 9"
        />

        {/* Orbital connection points */}
        <circle cx="83" cy="157" r="2.5" fill="#B58A62" />
        <circle cx="416" cy="184" r="2" fill="#B58A62" />
        <circle cx="326" cy="443" r="2.5" fill="#B58A62" />
        <circle cx="104" cy="354" r="2" fill="#B58A62" />
      </svg>

      {/* BACKGROUND STARS */}
      {stars.map((star, index) => (
        <motion.div
          key={index}
          aria-hidden="true"
          className="absolute rounded-full bg-accent"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            opacity: 0.45,
          }}
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: [0.2, 0.75, 0.2], scale: [0.8, 1.3, 0.8] }
          }
          transition={{
            duration: 3 + (index % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.3,
          }}
        />
      ))}

      {/* CENTRAL SUN */}
      <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-accent/50 bg-[#111214] shadow-[0_0_45px_rgba(181,138,98,0.16),inset_0_0_30px_rgba(181,138,98,0.1)] sm:h-36 sm:w-36">
          {/* Inner ring */}
          <div className="absolute inset-2 rounded-full border border-accent/20" />

          {/* Sun glow */}
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full blur-xl"
            style={{
              background:
                "radial-gradient(circle, rgba(181,138,98,0.2), transparent 70%)",
            }}
          />

          <div className="relative flex flex-col items-center">
            <span className="font-mono text-[36px] font-medium tracking-[-0.13em] text-accent sm:text-[42px]">
              {"</>"}
            </span>

            <span className="mt-2 text-[7px] font-medium uppercase tracking-[0.24em] text-muted sm:text-[8px]">
              Engineering
            </span>
          </div>
        </div>
      </div>

      {/* TECHNOLOGY PLANETS */}
      {technologies.map((technology, index) => {
        const Icon = technology.icon;

        return (
          <div
            key={technology.name}
            className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${technology.x}%`,
              top: `${technology.y}%`,
            }}
          >
            <motion.div
              className="group flex flex-col items-center gap-2"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: index * 0.08 },
                scale: { duration: 0.5, delay: index * 0.08 },
                y: {
                  duration: 3 + (index % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.35,
                },
              }}
            >
              {/* PLANET BODY */}
              <div
                className="relative flex items-center justify-center rounded-full border border-accent/40 bg-[#171719] shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:border-accent group-hover:shadow-[0_0_28px_rgba(181,138,98,0.3)]"
                style={{
                  width: technology.size,
                  height: technology.size,
                }}
              >
                {/* Planet atmosphere */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full opacity-70"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, rgba(208,170,130,0.22), transparent 65%)",
                  }}
                />

                {/* Planet surface detail */}
                <div className="absolute inset-[5px] rounded-full border border-accent/10" />

                <Icon
                  size={technology.size * 0.37}
                  strokeWidth={1.5}
                  className="relative z-10 text-accent transition-transform duration-500 group-hover:scale-110"
                />

                {/* Planet highlight */}
                <div
                  aria-hidden="true"
                  className="absolute right-[20%] top-[17%] h-1.5 w-1.5 rounded-full bg-accent/50 blur-[1px]"
                />
              </div>

              {/* TECHNOLOGY LABEL */}
              <span className="whitespace-nowrap rounded-full border border-border/80 bg-[#111214]/90 px-2.5 py-1 font-mono text-[9px] tracking-wide text-muted shadow-lg backdrop-blur-sm transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent">
                {technology.name}
              </span>
            </motion.div>
          </div>
        );
      })}

      {/* SMALL ORBITAL PARTICLES */}
      <div
        aria-hidden="true"
        className="absolute left-[24%] top-[48%] h-1.5 w-1.5 rounded-full bg-accent/70 shadow-[0_0_12px_rgba(181,138,98,0.6)]"
      />
      <div
        aria-hidden="true"
        className="absolute right-[24%] top-[31%] h-1 w-1 rounded-full bg-accent/50"
      />
    </div>
  );
}
const ATMOSPHERE_FADE = "linear-gradient(to bottom, transparent 0, #000 40vh, #000 calc(100% - 40vh), transparent 100%)";

// A column number that lights up once the scroll line reaches it
function LitNumber({
  children,
  progress,
  at,
}: {
  children: string;
  progress: MotionValue<number>;
  at: number;
}) {
  const opacity = useTransform(progress, [at - 0.08, at], [0, 1]);
  return (
    <span className="relative font-mono text-xs tracking-[0.2em] text-subtle">
      {children}
      <motion.span aria-hidden="true" style={{ opacity }} className="absolute inset-0 text-accent">
        {children}
      </motion.span>
    </span>
  );
}

// Warm light under the pointer, used by the hero buttons
function glowMove(event: React.PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  // Scroll dusk: the hero sun rises slightly and dims as you scroll away
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const sunY = useTransform(heroProgress, [0, 1], [0, -70]);
  // Expertise: a line along the top fills as you scroll through the section
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: gridProgress } = useScroll({
    target: gridRef,
    offset: ["start 80%", "end 55%"],
  });
  const gridSmooth = useSpring(gridProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.7,
  });
  const duskOpacity = useTransform(heroProgress, [0, 0.85], [0, 0.6]);

  const reveal = shouldReduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : fadeUp;

  return (
    <Layout>
      <div className="relative overflow-hidden bg-background">
        {/* HERO */}
        <section
          ref={heroRef}
          className="relative z-[1] flex min-h-[calc(100svh-76px)] items-center"
        >
          {/* MOBILE CORNER SUN */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:hidden"
          >
            <div
              className="absolute inset-0"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 0%, black 58%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, black 58%, transparent 100%)",
              }}
            >
              <MobileSolarVisual shouldReduceMotion={shouldReduceMotion} />
            </div>
          </div>
          {/* DESKTOP ATMOSPHERE: extends 40vh past the hero on both sides, so nothing ends at the hero edge. The mask fades it out. */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              ...(shouldReduceMotion ? {} : { y: sunY }),
              maskImage: ATMOSPHERE_FADE,
              WebkitMaskImage: ATMOSPHERE_FADE,
            }}
            className="pointer-events-none absolute inset-x-0 -bottom-[40vh] -top-[40vh] z-0 hidden lg:block"
          >
            <SolarVisual shouldReduceMotion={shouldReduceMotion} />
            {!shouldReduceMotion && (
              <motion.div
                style={{ opacity: duskOpacity }}
                className="absolute inset-0 bg-[radial-gradient(circle_1150px_at_76%_50%,rgba(92,38,18,0.75),rgba(7,8,11,0.85)_70%)]"
              />
            )}
          </motion.div>

          {/* HERO CONTENT */}
          <div
            className={`${pageWidth} relative z-10 grid items-center gap-10 py-20 lg:min-h-[700px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-20`}
          >
            {/* LEFT: Hero copy */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.16 },
                },
              }}
              className="relative z-10"
            >
              {/* Role */}
              <motion.div variants={reveal} className="mb-12">
                <div className="flex items-center gap-4">
                  <span className="h-px w-8 bg-accent" />
                  <span className="text-[10px] uppercase tracking-[0.28em] text-accent">
                    Backend Engineer / Full-stack Developer
                  </span>
                </div>
              </motion.div>

              {/* Name */}
              <motion.h1
                variants={reveal}
                className="relative whitespace-nowrap text-[clamp(3.5rem,7.2vw,7.5rem)] font-medium leading-none tracking-[-0.075em] text-foreground"
              >
                Aditya{" "}
                <span className="font-display font-normal italic text-accent">
                  Bhatt.
                </span>
                {!shouldReduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ backgroundPositionX: "100%" }}
                    animate={{ backgroundPositionX: "0%" }}
                    transition={{
                      duration: 1.4,
                      delay: 1.9,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute inset-0 bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(100deg, transparent 42%, rgba(255,236,200,0.95) 50%, transparent 58%)",
                      backgroundSize: "250% 100%",
                      WebkitBackgroundClip: "text",
                    }}
                  >
                    Aditya{" "}
                    <span className="font-display font-normal italic">
                      Bhatt.
                    </span>
                  </motion.span>
                )}
              </motion.h1>

              {/* Introduction */}
              <motion.p
                variants={reveal}
                className="mt-10 max-w-[490px] text-base leading-8 text-muted sm:text-lg sm:leading-9"
              >
                I build reliable backend systems, APIs, and product experiences
                with PHP, Laravel, and modern web technologies.
              </motion.p>

              {/* Buttons */}
              <motion.div
                variants={reveal}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <Link
                  href="#expertise"
                  onPointerMove={glowMove}
                  className="group relative isolate overflow-hidden before:absolute before:inset-0 before:-z-10 before:opacity-0 before:transition-opacity before:duration-300 before:bg-[radial-gradient(130px_circle_at_var(--mx,50%)_var(--my,50%),rgba(255,214,160,0.4),transparent_70%)] hover:before:opacity-100 inline-flex h-14 items-center justify-center gap-3 rounded-full border border-accent bg-accent px-7 text-[13px] font-medium tracking-wide text-background shadow-[0_0_20px_rgba(181,126,78,0.08)] transition-all duration-500 hover:border-accent-light hover:bg-accent-light hover:shadow-[0_0_28px_rgba(181,126,78,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Explore my work
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href="/contact"
                  onPointerMove={glowMove}
                  className="group relative isolate overflow-hidden before:absolute before:inset-0 before:-z-10 before:opacity-0 before:transition-opacity before:duration-300 before:bg-[radial-gradient(130px_circle_at_var(--mx,50%)_var(--my,50%),rgba(255,214,160,0.4),transparent_70%)] hover:before:opacity-100 inline-flex h-14 items-center justify-center gap-3 rounded-full border border-border bg-transparent px-7 text-[13px] font-medium tracking-wide text-foreground transition-all duration-500 hover:border-accent/60 hover:bg-accent/[0.05] hover:shadow-[0_0_22px_rgba(181,126,78,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Get in touch
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            </motion.div>

            {/* RIGHT: Reserved for desktop sun */}
            <div className="hidden lg:block" aria-hidden="true" />
          </div>

          {/* Scroll indicator */}
          <a
            href="#expertise"
            className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-subtle transition-colors hover:text-accent"
          >
            Scroll to explore
            <ArrowDown size={13} />
          </a>
        </section>

        {/* EXPERTISE */}
        <section
          id="expertise"
          className="relative border-t border-border bg-surface/30"
        >
          <div className={`${pageWidth} py-24 sm:py-32`}>
            {/* SECTION INTRO */}
            <div className="mb-16 max-w-3xl lg:mb-20">
              <p className="eyebrow mb-5">01 / What I do</p>

              <h2 className="section-heading">
                <LightSweep>
                  Engineering with
                  <br />
                  <span className="font-display font-normal italic text-accent">
                    purpose.
                  </span>
                </LightSweep>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                My work centres on building dependable backend systems,
                connecting services, and turning business requirements into
                practical software.
              </p>
            </div>

            {/* EXPERTISE AREAS */}
            <div
              ref={gridRef}
              className="relative grid gap-0 border-y md:border-x border-border md:grid-cols-3 md:divide-x md:divide-border"
            >
              <ScrollShip progress={gridSmooth} />
              {focusAreas.map((area, index) => {
                const Icon = area.icon;

                return (
                  <motion.article
                    key={area.number}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: shouldReduceMotion ? 0 : index * 0.1,
                    }}
                    onPointerMove={glowMove}
                    className="group relative isolate flex min-h-[330px] flex-col px-2 py-9 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:opacity-0 before:transition-opacity before:duration-500 before:bg-[radial-gradient(320px_circle_at_var(--mx,50%)_var(--my,50%),rgba(226,177,122,0.09),transparent_70%)] group-hover:before:opacity-100 hover:before:opacity-100 md:px-7 md:py-10 lg:px-10"
                  >
                    {/* NUMBER + ICON */}
                    <div className="mb-14 flex items-center justify-between">
                      {shouldReduceMotion ? (
                        <span className="font-mono text-xs tracking-[0.2em] text-subtle">
                          / {area.number}
                        </span>
                      ) : (
                        <LitNumber progress={gridSmooth} at={index / 3 + 0.08}>
                          {`/ ${area.number}`}
                        </LitNumber>
                      )}

                      <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:border-accent/50 group-hover:bg-accent/5">
                        {/* Satellite: orbits the circle while the column is hovered */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:animate-[spin_3s_linear_infinite] group-hover:opacity-100"
                        >
                          <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_8px_rgba(226,177,122,0.9)]" />
                        </span>

                        <Icon
                          size={20}
                          strokeWidth={1.35}
                          className="text-accent transition-transform duration-500 group-hover:-translate-y-1"
                        />
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-foreground lg:text-2xl">
                        {area.title}
                      </h3>

                      <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
                        {area.description}
                      </p>
                    </div>

                    {/* TECHNOLOGIES */}
                    <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-10">
                      {area.technologies.map((technology, techIndex) => (
                        <motion.span
                          key={technology}
                          initial={
                            shouldReduceMotion ? false : { opacity: 0, y: 8 }
                          }
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 1 }}
                          transition={{
                            duration: 0.4,
                            delay: 0.3 + index * 0.1 + techIndex * 0.07,
                          }}
                          className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle transition-colors duration-300 group-hover:text-accent/80"
                        >
                          {technology}
                        </motion.span>
                      ))}
                    </div>

                    {/* HOVER: a bright point on the bottom edge that follows the pointer */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <div className="h-px bg-[radial-gradient(180px_circle_at_var(--mx,50%)_50%,rgba(226,177,122,0.95),transparent_70%)]" />
                      <div className="-mt-px h-[5px] bg-[radial-gradient(240px_circle_at_var(--mx,50%)_0%,rgba(226,177,122,0.22),transparent_70%)] blur-[2px]" />
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section className="relative border-t border-border bg-surface/20">
          <div className={`${pageWidth} py-24 sm:py-32`}>
            {/* SECTION INTRO */}
            <div className="mb-16 flex flex-col gap-7 sm:mb-20 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow mb-5">02 / Selected work</p>

                <h2 className="section-heading">
                  Things I&apos;ve
                  <br />
                  <span className="font-display font-normal italic text-accent">
                    helped build.
                  </span>
                </h2>
              </div>

              <Link
                href="/work"
                onPointerMove={glowMove}
                className="group relative isolate overflow-hidden before:absolute before:inset-0 before:-z-10 before:opacity-0 before:transition-opacity before:duration-300 before:bg-[radial-gradient(130px_circle_at_var(--mx,50%)_var(--my,50%),rgba(255,214,160,0.4),transparent_70%)] hover:before:opacity-100 inline-flex h-14 items-center justify-center gap-3 rounded-full border border-border bg-transparent px-7 text-[13px] font-medium tracking-wide text-foreground transition-all duration-500 hover:border-accent/60 hover:bg-accent/[0.05] hover:shadow-[0_0_22px_rgba(181,126,78,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                View all projects
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            {/* PROJECT LIST */}
            <div className="border-t border-border">
              {projects.map((project, index) => (
                <motion.article
                  key={project.index}
                  onPointerMove={glowMove}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : index * 0.07,
                  }}
                  className="group relative isolate grid gap-6 overflow-hidden border-b border-border py-9 pl-3 transition-colors duration-300
                  before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:opacity-0 before:transition-opacity before:duration-500
                  before:bg-[radial-gradient(320px_circle_at_var(--mx,50%)_var(--my,50%),rgba(226,177,122,0.09),transparent_70%)]
                  group-hover:before:opacity-100 hover:before:opacity-100
                  sm:grid-cols-[72px_1fr_48px] sm:items-center sm:gap-8 sm:pl-4
                  lg:grid-cols-[100px_1fr_56px] lg:py-12 lg:pl-5"
                >
                  {/* PROJECT INDEX + SOLAR IGNITION */}
                  <div className="relative z-10 flex items-center gap-3 pl-2 sm:pl-3 lg:pl-4">
                    <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
                      {/* SOLAR CORONA */}
                      <span className="absolute inset-0 scale-75 rounded-full border border-accent/30 opacity-0 transition-all duration-700 group-hover:scale-125 group-hover:opacity-100" />

                      {/* ORBIT */}
                      <span className="absolute inset-[-3px] rounded-full border border-dashed border-accent/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-[spin_8s_linear_infinite]">
                        <span className="absolute -top-[2px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_7px_rgba(226,177,122,0.9)]" />
                      </span>

                      {/* SUN CORE */}
                      <span className="h-1.5 w-1.5 rounded-full bg-accent/50 shadow-[0_0_5px_rgba(226,177,122,0.25)] transition-all duration-500 group-hover:scale-150 group-hover:bg-[#FFE0B8] group-hover:shadow-[0_0_12px_rgba(226,177,122,0.9)]" />
                    </span>

                    <span className="font-mono text-xs tracking-[0.15em] text-subtle transition-colors duration-300 group-hover:text-accent">
                      / {project.index}
                    </span>
                  </div>

                  {/* PROJECT DETAILS */}
                  <div className="relative z-10">
                    <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
                      {project.category}
                    </p>

                    <h3 className="text-2xl font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent sm:text-3xl lg:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                      {project.stack.map((technology) => (
                        <span
                          key={technology}
                          className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle transition-colors duration-300 group-hover:text-muted"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* PROJECT LINK */}
                  <Link
                    href="/work"
                    aria-label={`Explore ${project.title} in the work portfolio`}
                    className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-background sm:justify-self-end lg:h-12 lg:w-12"
                  >
                    <ArrowUpRight
                      size={19}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>

                  {/* POINTER-TRACKING SOLAR EDGE */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 z-10 h-px w-full opacity-0 transition-opacity duration-300
              bg-[radial-gradient(300px_circle_at_var(--mx,50%)_50%,rgba(226,177,122,0.95),transparent_72%)]
              group-hover:opacity-100"
                  />
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="relative isolate overflow-hidden border-t border-border bg-surface/30">
          <div className={`${pageWidth} relative py-28 sm:py-36`}>
            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
              {/* CONTACT COPY */}
              <div className="relative z-10">
                <p className="eyebrow mb-7">03 / What&apos;s next</p>

                <h2 className="text-[clamp(3rem,6vw,6.5rem)] font-medium leading-[1.02] tracking-[-0.06em] text-foreground">
                  Have something
                  <br />
                  worth building?
                  <br />
                  <span className="font-display font-normal italic text-accent">
                    Let&apos;s talk.
                  </span>
                </h2>

                <p className="mt-8 max-w-xl text-base leading-8 text-muted">
                  I&apos;m interested in meaningful engineering work,
                  challenging backend problems, and opportunities to build
                  useful products.
                </p>

                {/* BUTTONS */}
                <motion.div
                  variants={reveal}
                  className="mt-10 flex flex-wrap items-center gap-4"
                >
                  <Link
                    href="/contact"
                    className="group inline-flex h-14 items-center justify-center gap-3 rounded-full border border-accent/50 bg-accent px-7 text-[13px] font-semibold tracking-wide text-background shadow-[0_0_20px_rgba(181,126,78,0.1)] transition-all duration-500 hover:border-accent-light hover:bg-accent-light hover:shadow-[0_0_32px_rgba(181,126,78,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    Start a conversation
                    <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-background/10">
                      <span className="absolute inset-0 rounded-full border border-background/20 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-180" />
                      <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </motion.div>
              </div>

              {/* DEVELOPER ORBIT */}
              <div className="relative z-10 mt-4 lg:mt-0">
                <DeveloperOrbit shouldReduceMotion={!!shouldReduceMotion} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
