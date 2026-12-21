"use client";

import { useEffect, useRef } from "react";

// Fixed seed and shared clock: every instance draws the same frame,
// so the preloader can hand over to the hero without a visible change.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

export default function SolarVisual({
  shouldReduceMotion,
  centerX = 0.76,
  ambient = true,
}: {
  shouldReduceMotion: boolean;
  centerX?: number;
  ambient?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const rand = seeded(1234);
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
      x: rand(),
      y: rand(),
      vx: (rand() - 0.5) * 0.0005,
      vy: (rand() - 0.5) * 0.0005,
      size: rand() * 1.4 + 0.3,
      opacity: rand() * 0.55 + 0.15,
      phase: rand() * Math.PI * 2,
    }));

    // Particles forming the actual sun
    const solarParticles = Array.from({ length: 1900 }, () => {
      const angle = rand() * Math.PI * 2;
      const distance = Math.sqrt(rand());

      return {
        angle,
        distance,
        size: rand() * 1.5 + 0.45,
        opacity: rand() * 0.65 + 0.25,
        phase: rand() * Math.PI * 2,
        speed: (rand() - 0.5) * 0.35,
        turbulence: rand() * 2.8 + 0.5,
      };
    });

    // Wider atmospheric particle field
    // Distributed around the sun, with a gentle extension toward the left.
    const ambientParticles = Array.from({ length: 310 }, () => {
      const angle = rand() * Math.PI * 2;
      const distance = Math.sqrt(rand());

      return {
        x: 0.79 + Math.cos(angle) * distance * 0.53,
        y: 0.5 + Math.sin(angle) * distance * 0.72,
        size: rand() * 1.05 + 0.25,
        opacity: rand() * 0.38 + 0.12,
        phase: rand() * Math.PI * 2,
        drift: rand() * 0.00012 + 0.000025,
        direction: rand() > 0.5 ? 1 : -1,
        warmth: rand(),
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
      if (!shouldReduceMotion) time = performance.now() * 0.00072;
      // Moves the star and dust fields together with the sun
      const shift = (centerX - 0.76) * width;
      const size = Math.min(height, 560);
      const cx = width * centerX;
      const cy = height / 2;
      const radius = size * 0.29;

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

      (ambient ? ambientParticles : []).forEach((particle) => {
        if (!shouldReduceMotion) {
          particle.x += particle.drift * particle.direction;

          // Keep particles within the atmospheric field
          if (particle.x > 1.08) particle.x = 0.35;
          if (particle.x < 0.2) particle.x = 0.95;
        }

        const x = particle.x * width + shift;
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
      // 4. Solar plasma & smoke corona
      // --------------------------------

      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = "screen";

      // Stable pseudo-random values
      const random = (n: number) => {
        const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
        return value - Math.floor(value);
      };

      // Draw a soft, volumetric-looking gas cloud
      const drawCloud = (
        x: number,
        y: number,
        rx: number,
        ry: number,
        opacity: number,
        phase: number,
        warmth = 0,
      ) => {
        const breathe = 1 + Math.sin(time * 0.32 + phase) * 0.055;

        const driftX = Math.sin(time * 0.19 + phase) * radius * 0.012;

        const driftY = Math.cos(time * 0.23 + phase * 1.4) * radius * 0.014;

        const w = rx * breathe;
        const h = ry * breathe;

        ctx.save();
        ctx.translate(x + driftX, y + driftY);
        ctx.rotate(Math.sin(time * 0.12 + phase) * 0.08);

        const gradient = ctx.createRadialGradient(
          0,
          0,
          0,
          0,
          0,
          Math.max(w, h),
        );

        const flicker = 0.85 + Math.sin(time * 0.55 + phase) * 0.15;

        gradient.addColorStop(
          0,
          `rgba(230, 169, ${warmth ? 112 : 130}, ${opacity * flicker})`,
        );

        gradient.addColorStop(
          0.28,
          `rgba(197, 132, 83, ${opacity * 0.65 * flicker})`,
        );

        gradient.addColorStop(0.62, `rgba(153, 91, 57, ${opacity * 0.22})`);

        gradient.addColorStop(1, "rgba(120, 70, 45, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      };

      // 1. Inner plasma glow
      // A soft energetic atmosphere hugging the sun
      const innerGlow = ctx.createRadialGradient(
        0,
        0,
        radius * 0.94,
        0,
        0,
        radius * 1.48,
      );

      innerGlow.addColorStop(0, "rgba(215, 155, 95, 0.13)");
      innerGlow.addColorStop(0.35, "rgba(190, 120, 72, 0.075)");
      innerGlow.addColorStop(0.72, "rgba(155, 90, 55, 0.025)");
      innerGlow.addColorStop(1, "rgba(130, 70, 40, 0)");

      ctx.fillStyle = innerGlow;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // 2. Surface plasma pockets
      // Uneven patches of glowing gas around the sphere
      for (let i = 0; i < 42; i++) {
        const angle = random(i + 10) * Math.PI * 2;
        const distance = radius * (1.04 + random(i + 20) * 0.2);

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        const rx = radius * (0.08 + random(i + 30) * 0.15);
        const ry = radius * (0.07 + random(i + 40) * 0.13);

        const opacity = 0.045 + random(i + 50) * 0.085;

        drawCloud(
          x,
          y,
          rx,
          ry,
          opacity,
          random(i + 60) * Math.PI * 2,
          i % 4 === 0 ? 1 : 0,
        );
      }

      // 3. Outer atmospheric smoke
      // Larger, softer clouds extending into the darkness
      for (let i = 0; i < 32; i++) {
        const angle = random(i + 100) * Math.PI * 2;
        const distance = radius * (1.12 + random(i + 110) * 0.48);

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        const rx = radius * (0.12 + random(i + 120) * 0.24);
        const ry = radius * (0.1 + random(i + 130) * 0.22);

        const opacity = 0.025 + random(i + 140) * 0.055;

        drawCloud(x, y, rx, ry, opacity, random(i + 150) * Math.PI * 2);
      }

      // 4. Prominent plasma bursts
      // Six localized regions of brighter, expanding energy
      const burstAngles = [0.35, 1.48, 2.35, 3.42, 4.65, 5.55];

      for (let i = 0; i < burstAngles.length; i++) {
        const angle = burstAngles[i];
        const phase = i * 2.3;

        const distance = radius * (1.18 + random(i + 200) * 0.2);

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        // Broad soft glow
        drawCloud(x, y, radius * 0.28, radius * 0.18, 0.1, phase, 1);

        // Smaller, brighter gas pockets
        drawCloud(
          x + Math.cos(angle + 0.5) * radius * 0.09,
          y + Math.sin(angle + 0.5) * radius * 0.09,
          radius * 0.13,
          radius * 0.1,
          0.13,
          phase + 1.2,
          1,
        );

        // Diffuse smoke around each burst
        drawCloud(
          x + Math.cos(angle - 0.4) * radius * 0.15,
          y + Math.sin(angle - 0.4) * radius * 0.15,
          radius * 0.32,
          radius * 0.24,
          0.045,
          phase + 2,
        );
      }

      // 5. Final diffuse atmospheric haze
      const outerHaze = ctx.createRadialGradient(
        0,
        0,
        radius * 1.1,
        0,
        0,
        radius * 1.9,
      );

      outerHaze.addColorStop(0, "rgba(180, 112, 68, 0.035)");
      outerHaze.addColorStop(0.55, "rgba(155, 91, 56, 0.018)");
      outerHaze.addColorStop(1, "rgba(130, 70, 40, 0)");

      ctx.fillStyle = outerHaze;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.9, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // --------------------------------
      // 5. Solar corona
      // --------------------------------

      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = "screen";

      const smoothstep = (a: number, b: number, value: number) => {
        const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
        return t * t * (3 - 2 * t);
      };

      for (let i = 0; i < 240; i++) {
        const angle = (i / 240) * Math.PI * 2;
        const wave = Math.sin(i * 7.13) * 0.5 + 0.5;
        const pulse = Math.sin(time * 0.8 + i * 0.12) * 0.5 + 0.5;

        const inner = radius * 1.02;
        const baseOuter = radius * (1.12 + wave * 0.27 + pulse * 0.035);

        // Only selected rays become active flares
        const isFlare = random(i * 17 + 91) > 0.925;

        // Each flare has its own animation cycle
        const phase = random(i * 31 + 17) * Math.PI * 2;
        const speed = 0.35 + random(i * 13 + 7) * 0.45;

        const cycle = Math.sin(time * speed + phase) * 0.5 + 0.5;

        // Smooth emergence and disappearance
        const activity =
          smoothstep(0.25, 0.72, cycle) * (1 - smoothstep(0.84, 1, cycle));

        // Small independent sideways movement
        const drift = isFlare
          ? Math.sin(time * 0.38 + phase) * 0.018 +
            Math.sin(time * 0.21 + phase * 1.7) * 0.012
          : 0;

        const flareAngle = angle + drift;

        // Flares grow beyond the normal corona
        const flareGrowth = isFlare
          ? activity * (0.12 + random(i * 23 + 4) * 0.22)
          : 0;

        const outer = baseOuter + radius * flareGrowth;

        const startX = Math.cos(flareAngle) * inner;
        const startY = Math.sin(flareAngle) * inner;
        const endX = Math.cos(flareAngle) * outer;
        const endY = Math.sin(flareAngle) * outer;

        // Original subtle rays remain mostly unchanged
        const baseOpacity = 0.12 + wave * 0.23 + pulse * 0.08;
        const baseWidth = 0.5 + wave * 0.8;

        const flareOpacity = activity * 0.48;
        const flareWidth = activity * 1.6;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);

        ctx.strokeStyle = `rgba(215, 164, 108, ${baseOpacity + flareOpacity})`;

        ctx.lineWidth = baseWidth + flareWidth;
        ctx.lineCap = "round";
        ctx.stroke();

        // Soft rounded plasma tip on active flares
        if (isFlare && activity > 0.025) {
          const tipRadius =
            radius * (0.008 + activity * (0.009 + random(i * 41 + 5) * 0.009));

          const glowRadius = tipRadius * (3.5 + activity * 2);

          const glow = ctx.createRadialGradient(
            endX,
            endY,
            0,
            endX,
            endY,
            glowRadius,
          );

          glow.addColorStop(0, `rgba(255, 210, 157, ${activity * 0.42})`);

          glow.addColorStop(0.35, `rgba(231, 165, 105, ${activity * 0.2})`);

          glow.addColorStop(1, "rgba(190, 115, 70, 0)");

          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(endX, endY, glowRadius, 0, Math.PI * 2);
          ctx.fill();

          // Bright rounded plasma bead
          ctx.fillStyle = `rgba(255, 207, 151, ${activity * 0.58})`;

          ctx.beginPath();
          ctx.arc(endX, endY, tipRadius, 0, Math.PI * 2);
          ctx.fill();
        }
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

        ctx.font = `italic ${radius * 0.75}px Georgia, serif`;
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
        ctx.arc(x + shift, y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(216, 173, 125, ${star.opacity * twinkle})`;
        ctx.fill();
      });

    };;;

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
  }, [shouldReduceMotion, centerX, ambient]);

  return (
    <div className="absolute inset-0 h-full w-full">
      <canvas
        ref={canvasRef}
        data-solar-hero-canvas
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
