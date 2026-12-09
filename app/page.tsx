"use client";

import { motion, useReducedMotion } from "framer-motion";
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
    category: "Personal · In progress",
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

function SolarVisual({ shouldReduceMotion }: { shouldReduceMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let time = 0;
    let animationFrame = 0;
    let reveal = 0;

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };

    // Background stars
    const stars = Array.from({ length: 230 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0005,
      vy: (Math.random() - 0.5) * 0.0005,
      size: Math.random() * 1.4 + 0.3,
      opacity: Math.random() * 0.55 + 0.15,
      phase: Math.random() * Math.PI * 2,
    }));

    // Particles forming the actual sun
    const solarParticles = Array.from({ length: 1900 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.sqrt(Math.random());

      return {
        angle,
        distance,
        size: Math.random() * 1.5 + 0.45,
        opacity: Math.random() * 0.65 + 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: (Math.random() - 0.5) * 0.35,
        turbulence: Math.random() * 2.8 + 0.5,
      };
    });

    // Wider atmospheric particle field
    // Distributed around the sun, with a gentle extension toward the left.
    const ambientParticles = Array.from({ length: 310 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.sqrt(Math.random());

      return {
        x: 0.79 + Math.cos(angle) * distance * 0.53,
        y: 0.5 + Math.sin(angle) * distance * 0.72,
        size: Math.random() * 1.05 + 0.25,
        opacity: Math.random() * 0.38 + 0.12,
        phase: Math.random() * Math.PI * 2,
        drift: Math.random() * 0.00012 + 0.000025,
        direction: Math.random() > 0.5 ? 1 : -1,
        warmth: Math.random(),
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      mouse.active = inside;

      if (inside) {
        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;
      }

      if (shouldReduceMotion) draw();
    };

    const handlePointerLeave = () => {
      mouse.active = false;

      if (shouldReduceMotion) draw();
    };

    const draw = () => {
      const size = Math.min(height, 560);
      const cx = width * 0.76;
      const cy = height / 2;
      const radius = size * 0.205;

      ctx.clearRect(0, 0, width, height);

      // --------------------------------
      // 1. Ambient solar atmosphere
      // --------------------------------

      const atmosphere = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.5,
        cx,
        cy,
        size * 0.49,
      );

      atmosphere.addColorStop(0, "rgba(205, 151, 96, 0.16)");
      atmosphere.addColorStop(0.4, "rgba(181, 138, 98, 0.065)");
      atmosphere.addColorStop(1, "rgba(181, 138, 98, 0)");

      ctx.fillStyle = atmosphere;
      ctx.fillRect(0, 0, width, height);

      // --------------------------------
      // 2. Wider atmospheric particles
      // --------------------------------

      ambientParticles.forEach((particle) => {
        if (!shouldReduceMotion) {
          particle.x += particle.drift * particle.direction;

          // Keep particles within the atmospheric field
          if (particle.x > 1.08) particle.x = 0.35;
          if (particle.x < 0.2) particle.x = 0.95;
        }

        const x = particle.x * width;
        const y =
          particle.y * height + Math.sin(time * 0.5 + particle.phase) * 4;

        // Fade the field toward the left to protect hero typography
        const leftFade = Math.min(1, Math.max(0, (particle.x - 0.14) / 0.34));

        // Fade particles near the canvas edges
        const verticalFade = Math.min(
          1,
          particle.y / 0.12,
          (1 - particle.y) / 0.12,
        );

        const twinkle = 0.65 + Math.sin(time * 1.1 + particle.phase) * 0.35;

        const alpha =
          particle.opacity * leftFade * Math.max(0, verticalFade) * twinkle;

        const color = particle.warmth > 0.75 ? "226, 177, 122" : "181, 138, 98";

        ctx.beginPath();
        ctx.arc(x, y, particle.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(${color}, ${alpha})`;
        ctx.fill();
      });

      // --------------------------------
      // 3. Determine reveal intensity
      // --------------------------------

      const pointerDistance = Math.hypot(mouse.x - cx, mouse.y - cy);

      const targetReveal =
        mouse.active && pointerDistance < radius * 2.1
          ? 1 - pointerDistance / (radius * 2.1)
          : 0;

      reveal += (targetReveal - reveal) * 0.075;

      // --------------------------------
      // 4. Solar corona
      // --------------------------------

      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = "screen";

      for (let i = 0; i < 240; i++) {
        const angle = (i / 240) * Math.PI * 2;
        const wave = Math.sin(i * 7.13) * 0.5 + 0.5;
        const pulse = Math.sin(time * 0.8 + i * 0.12) * 0.5 + 0.5;

        const inner = radius * 1.02;
        const outer = radius * (1.12 + wave * 0.27 + pulse * 0.035);

        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);

        ctx.strokeStyle = `rgba(215, 164, 108, ${
          0.12 + wave * 0.23 + pulse * 0.08
        })`;

        ctx.lineWidth = 0.5 + wave * 0.8;
        ctx.stroke();
      }

      ctx.restore();

      // --------------------------------
      // 5. Hidden initials underneath
      // --------------------------------

      if (reveal > 0.005) {
        ctx.save();

        const textOpacity = Math.min(1, reveal * 1.7);

        ctx.globalAlpha = textOpacity;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.font = `italic ${radius * 0.85}px Georgia, serif`;
        ctx.fillStyle = "#d9ad7d";

        ctx.shadowColor = "rgba(205, 151, 96, 0.55)";
        ctx.shadowBlur = 24;

        ctx.fillText("AB", cx, cy + radius * 0.025);

        ctx.restore();
      }

      // --------------------------------
      // 6. Particle sun
      // --------------------------------

      solarParticles.forEach((particle) => {
        const angle = particle.angle + time * particle.speed * 0.08;

        const surfaceWave =
          Math.sin(time * 1.2 + particle.phase) * particle.turbulence;

        const baseRadius = radius * particle.distance;

        const revealDisplacement =
          reveal * (1 - particle.distance) * radius * 0.9;

        const particleRadius = baseRadius + surfaceWave + revealDisplacement;

        const x = cx + Math.cos(angle) * particleRadius;
        const y = cy + Math.sin(angle) * particleRadius;

        const flicker = 0.7 + Math.sin(time * 1.5 + particle.phase) * 0.3;

        const alpha = particle.opacity * flicker * (1 - reveal * 0.12);

        ctx.beginPath();
        ctx.arc(x, y, particle.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(226, 177, 122, ${alpha})`;
        ctx.fill();
      });

      // --------------------------------
      // 7. Background stars + mouse gravity
      // --------------------------------

      stars.forEach((star) => {
        let x = star.x * width;
        let y = star.y * height;

        if (!shouldReduceMotion) {
          star.vx += Math.sin(time + star.phase) * 0.000003;
          star.vy += Math.cos(time + star.phase) * 0.000003;

          if (mouse.active) {
            const dx = mouse.x - x;
            const dy = mouse.y - y;
            const distance = Math.hypot(dx, dy);

            if (distance < size * 0.3 && distance > 1) {
              const force = (1 - distance / (size * 0.3)) * 0.000045;

              star.vx += (dx / distance) * force;
              star.vy += (dy / distance) * force;
            }
          }

          star.vx *= 0.985;
          star.vy *= 0.985;

          star.x += star.vx;
          star.y += star.vy;

          if (star.x < 0) star.x = 1;
          if (star.x > 1) star.x = 0;
          if (star.y < 0) star.y = 1;
          if (star.y > 1) star.y = 0;

          x = star.x * width;
          y = star.y * height;
        }

        const twinkle = 0.7 + Math.sin(time * 1.5 + star.phase) * 0.3;

        ctx.beginPath();
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(216, 173, 125, ${star.opacity * twinkle})`;
        ctx.fill();
      });

      time += 0.012;
    };

    // Single animation loop
    const animate = () => {
      draw();

      if (!shouldReduceMotion) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    resize();

    const observer = new ResizeObserver(() => {
      resize();
      if (shouldReduceMotion) draw();
    });

    observer.observe(canvas);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [shouldReduceMotion]);

  return (
    <div className="absolute inset-0 h-full w-full">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}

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
    let animationFrame = 0;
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

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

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

      if (!shouldReduceMotion) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrame);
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

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  const reveal = shouldReduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : fadeUp;

  return (
    <Layout>
      <div className="relative overflow-hidden bg-background">
        {/* HERO */}
        <section className="relative flex min-h-[calc(100svh-76px)] items-center">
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
          {/* DESKTOP ATMOSPHERE */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.8, delay: 0.2, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
          >
            <SolarVisual shouldReduceMotion={shouldReduceMotion} />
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
                className="whitespace-nowrap text-[clamp(3.5rem,7.2vw,7.5rem)] font-medium leading-none tracking-[-0.075em] text-foreground"
              >
                Aditya{" "}
                <span className="font-display font-normal italic text-accent">
                  Bhatt.
                </span>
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
                  className="group inline-flex items-center gap-4 rounded-full border border-accent bg-accent px-7 py-4 text-sm font-medium tracking-wide text-background transition-colors hover:bg-accent-light"
                >
                  Explore my work
                  <ArrowDown
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-y-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-4 rounded-full border border-border px-7 py-4 text-sm font-medium text-foreground transition-all duration-300 hover:border-accent hover:bg-accent/[0.07]"
                >
                  Get in touch
                  <ArrowUpRight
                    size={17}
                    className="text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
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
            <div className="mb-16 grid gap-8 lg:mb-20 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <div>
                <p className="eyebrow mb-5">01 / What I do</p>

                <h2 className="section-heading">
                  Engineering with
                  <br />
                  <span className="font-display font-normal italic text-accent">
                    purpose.
                  </span>
                </h2>
              </div>

              <p className="max-w-xl text-base leading-8 text-muted lg:justify-self-end">
                My work centres on building dependable backend systems,
                connecting services, and turning business requirements into
                practical software.
              </p>
            </div>

            {/* EXPERTISE AREAS */}
            <div className="grid gap-0 border-y border-border md:grid-cols-3 md:divide-x md:divide-border">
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
                    className="group relative flex min-h-[330px] flex-col px-2 py-9 md:px-7 md:py-10 lg:px-10"
                  >
                    {/* NUMBER + ICON */}
                    <div className="mb-14 flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.2em] text-subtle">
                        / {area.number}
                      </span>

                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:border-accent/50 group-hover:bg-accent/5">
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
                      {area.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle transition-colors duration-300 group-hover:text-accent/80"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    {/* HOVER ACCENT */}
                    <div className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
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
                className="group inline-flex w-fit items-center gap-3 border-b border-border pb-3 text-sm text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                View all projects
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* PROJECT LIST */}
            <div className="border-t border-border">
              {projects.map((project, index) => (
                <motion.article
                  key={project.index}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : index * 0.07,
                  }}
                  className="group relative grid gap-6 border-b border-border py-9 transition-colors duration-300 sm:grid-cols-[72px_1fr_48px] sm:items-center sm:gap-8 lg:grid-cols-[100px_1fr_56px] lg:py-12"
                >
                  {/* PROJECT INDEX */}
                  <span className="font-mono text-xs tracking-[0.15em] text-subtle transition-colors duration-300 group-hover:text-accent">
                    / {project.index}
                  </span>

                  {/* PROJECT DETAILS */}
                  <div>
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
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-background sm:justify-self-end lg:h-12 lg:w-12"
                  >
                    <ArrowUpRight
                      size={19}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>

                  {/* HOVER ACCENT */}
                  <div className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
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

                <Link
                  href="/contact"
                  className="group mt-10 inline-flex items-center gap-4 rounded-full border border-accent/50 bg-accent px-7 py-4 text-sm font-semibold text-background transition-all duration-300 hover:border-accent-light hover:bg-accent-light"
                >
                  Start a conversation
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-background/10">
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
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
