"use client";

import { motion, useReducedMotion } from "framer-motion";

import { useEffect, useRef, useState } from "react";

interface PageResumeVisualProps {
  className?: string;
  shouldReduceMotion?: boolean;
}

const stars = [
  // Newly extended left-side stars
  [-88, 105, 0.8],
  [-42, 235, 1],
  [-96, 355, 0.9],
  [-35, 465, 0.8],
  [-82, 590, 1],
  [-15, 665, 0.7],

  // Existing stars
  [35, 95, 0.9],
  [105, 180, 1.1],
  [185, 75, 0.8],
  [265, 145, 1],
  [340, 55, 0.9],
  [425, 115, 1.1],
  [515, 65, 0.8],
  [610, 125, 1],
  [690, 80, 0.9],

  [35, 95, 0.9],
  [105, 180, 1.1],
  [185, 75, 0.8],
  [265, 145, 1],
  [340, 55, 0.9],
  [425, 115, 1.1],
  [515, 65, 0.8],
  [610, 125, 1],
  [690, 80, 0.9],

  [55, 310, 0.8],
  [155, 355, 1],
  [245, 290, 0.9],
  [330, 235, 0.8],
  [465, 300, 1],
  [565, 255, 0.9],
  [675, 350, 1.1],

  [35, 485, 0.9],
  [125, 570, 1],
  [225, 465, 0.8],
  [310, 625, 1.1],
  [420, 550, 0.9],
  [510, 650, 0.8],
  [615, 535, 1],
  [700, 620, 0.9],
];

export default function PageResumeVisual({
  className = "",
  shouldReduceMotion = false,
}: PageResumeVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion || prefersReducedMotion === true;

  const FLIGHT_PATH = `
  M 610 560
  C 575 535, 535 475, 455 455
  C 375 435, 310 475, 275 415
  C 235 345, 305 285, 255 220
  C 205 155, 105 130, -85 35
`;

  type FlightState = {
    x: number;
    y: number;
    angle: number;
    progress: number;
  };

  type DebrisState = {
    x: number;
    y: number;
    rotation: number;
    vx: number;
    vy: number;
    vr: number;
  };

  const flightPathRef = useRef<SVGPathElement>(null);

  const debrisRef = useRef<DebrisState[]>([
    { x: 0, y: 0, rotation: 0, vx: 0, vy: 0, vr: 0 },
    { x: 0, y: 0, rotation: 0, vx: 0, vy: 0, vr: 0 },
    { x: 0, y: 0, rotation: 0, vx: 0, vy: 0, vr: 0 },
    { x: 0, y: 0, rotation: 0, vx: 0, vy: 0, vr: 0 },
  ]);

  const [flight, setFlight] = useState<FlightState>({
    x: 610,
    y: 560,
    angle: -40,
    progress: 0,
  });

  const [asteroidDrift, setAsteroidDrift] = useState(
    debrisRef.current.map(({ x, y, rotation }) => ({ x, y, rotation })),
  );

  const stationDebrisRef = useRef<DebrisState[]>([
    { x: 0, y: 0, rotation: 0, vx: 0, vy: 0, vr: 0 },
    { x: 0, y: 0, rotation: 0, vx: 0, vy: 0, vr: 0 },
    { x: 0, y: 0, rotation: 0, vx: 0, vy: 0, vr: 0 },
    { x: 0, y: 0, rotation: 0, vx: 0, vy: 0, vr: 0 },
  ]);

  const [stationDrift, setStationDrift] = useState(
    stationDebrisRef.current.map(({ x, y, rotation }) => ({
      x,
      y,
      rotation,
    })),
  );

  useEffect(() => {
    if (reduceMotion) return;

    const path = flightPathRef.current;
    if (!path) return;

    const length = path.getTotalLength();
    const duration = 18000;
    const collisionRadii = [125, 200, 200, 125];

    // Original asteroid centres.
    const asteroidPositions = [
      { x: 550, y: 275 },
      { x: 410, y: 305 },
      { x: 165, y: 515 },
      { x: 500, y: 580 },
    ];

    let frame = 0;
    let startTime: number | null = null;
    let previousProgress = 0;

    const animate = (now: number) => {
      if (startTime === null) startTime = now;

      const elapsed = (now - startTime) % duration;
      const progress = elapsed / duration;

      // Reset debris when the ship begins its next pass.
      if (progress < previousProgress) {
        const resetDebris = () => ({
          x: 0,
          y: 0,
          rotation: 0,
          vx: 0,
          vy: 0,
          vr: 0,
        });

        debrisRef.current = debrisRef.current.map(resetDebris);
        stationDebrisRef.current = stationDebrisRef.current.map(resetDebris);
      }

      previousProgress = progress;

      const distanceAlongPath = progress * length;
      const point = path.getPointAtLength(distanceAlongPath);

      const nextPoint = path.getPointAtLength(
        Math.min(distanceAlongPath + 1, length),
      );

      const angle =
        (Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * 180) /
        Math.PI;

      setFlight({
        x: point.x,
        y: point.y,
        angle,
        progress,
      });

      // Detect proximity and gently push asteroids away.
      const updatedDebris = debrisRef.current.map((debris, index) => {
        const asteroid = asteroidPositions[index];

        const dx = asteroid.x + debris.x - point.x;
        const dy = asteroid.y + debris.y - point.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const collisionRadius = collisionRadii[index];

        if (distance < collisionRadius && distance > 0) {
          const strength = (collisionRadius - distance) / collisionRadius;

          // Gentle outward impulse.
          debris.vx += (dx / distance) * strength * 0.018;
          debris.vy += (dy / distance) * strength * 0.018;

          // Small rotational disturbance.
          debris.vr += strength * (index % 2 === 0 ? 0.006 : -0.006);
        }

        // Smooth drift with gradual damping.
        debris.vx *= 0.994;
        debris.vy *= 0.994;
        debris.vr *= 0.992;

        debris.x += debris.vx;
        debris.y += debris.vy;
        debris.rotation += debris.vr;

        return {
          x: debris.x,
          y: debris.y,
          rotation: debris.rotation,
          vx: debris.vx,
          vy: debris.vy,
          vr: debris.vr,
        };
      });

      debrisRef.current = updatedDebris;

      setAsteroidDrift(
        updatedDebris.map(({ x, y, rotation }) => ({
          x,
          y,
          rotation,
        })),
      );

      // Orbital station fragments — react to the same spacecraft position.
      const stationPositions = [
        { x: 350, y: 430 },
        { x: 280, y: 355 },
        { x: 230, y: 245 },
        { x: 190, y: 175 },
      ];

      const stationCollisionRadii = [145, 135, 125, 115];

      const updatedStationDebris = stationDebrisRef.current.map(
        (debris, index) => {
          const fragment = stationPositions[index];

          const dx = fragment.x + debris.x - point.x;
          const dy = fragment.y + debris.y - point.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          const collisionRadius = stationCollisionRadii[index];

          if (distance < collisionRadius && distance > 0) {
            const strength = (collisionRadius - distance) / collisionRadius;

            // Gently push the fragment away from the spacecraft.
            debris.vx += (dx / distance) * strength * 0.018;
            debris.vy += (dy / distance) * strength * 0.018;

            // Slight rotational disturbance.
            debris.vr += strength * (index % 2 === 0 ? 0.006 : -0.006);
          }

          // Gradually settle the fragment after the spacecraft passes.
          debris.vx *= 0.994;
          debris.vy *= 0.994;
          debris.vr *= 0.992;

          debris.x += debris.vx;
          debris.y += debris.vy;
          debris.rotation += debris.vr;

          return {
            x: debris.x,
            y: debris.y,
            rotation: debris.rotation,
            vx: debris.vx,
            vy: debris.vy,
            vr: debris.vr,
          };
        },
      );

      stationDebrisRef.current = updatedStationDebris;

      setStationDrift(
        updatedStationDebris.map(({ x, y, rotation }) => ({
          x,
          y,
          rotation,
        })),
      );

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [reduceMotion]);

  // HYPERDRIVE — activates near the end of the flight route
  const hyperdriveDistance = Math.hypot(flight.x - -85, flight.y - 35);

  const hyperdriveProgress = reduceMotion
    ? 0
    : Math.max(0, Math.min(1, (120 - hyperdriveDistance) / 120));

  // Smooth acceleration during the final approach
  const surgeRaw = Math.max(0, Math.min(1, (hyperdriveProgress - 0.35) / 0.65));

  const hyperdriveSurge = surgeRaw * surgeRaw * (3 - 2 * surgeRaw);

  const hyperdriveIntensity = hyperdriveSurge * hyperdriveSurge;

  // A brief flash just before the ship vanishes
  const hyperdriveFlash = reduceMotion
    ? 0
    : Math.max(0, 1 - Math.abs(hyperdriveProgress - 0.94) / 0.06);

  const hyperdriveOpacity = hyperdriveProgress;

  return (
    <svg
      viewBox="-110 0 830 720"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      preserveAspectRatio="xMaxYMid meet"
      aria-label="An exploration spacecraft travelling through an asteroid field"
    >
      <defs>
        {/* AMBIENT ATMOSPHERE */}
        <radialGradient id="resume-ambient" cx="48%" cy="48%" r="68%">
          <stop offset="0%" stopColor="#392D25" stopOpacity=".48" />
          <stop offset="55%" stopColor="#1C1918" stopOpacity=".3" />
          <stop offset="100%" stopColor="#08090D" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="resume-nebula" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#B57E4E" stopOpacity=".22" />
          <stop offset="55%" stopColor="#80604B" stopOpacity=".08" />
          <stop offset="100%" stopColor="#80604B" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="resume-cool-depth" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#526078" stopOpacity=".16" />
          <stop offset="100%" stopColor="#526078" stopOpacity="0" />
        </radialGradient>

        {/* ASTEROID SURFACES */}
        <linearGradient id="resume-rock">
          <stop offset="0%" stopColor="#8C7665" stopOpacity=".8" />
          <stop offset="45%" stopColor="#4C4038" stopOpacity=".85" />
          <stop offset="100%" stopColor="#211E1C" />
        </linearGradient>

        <linearGradient id="resume-rock-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D6AD86" stopOpacity=".65" />
          <stop offset="100%" stopColor="#6A5140" stopOpacity=".05" />
        </linearGradient>

        {/* SPACECRAFT BODY */}
        <linearGradient id="resume-ship-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0D2B2" />
          <stop offset="35%" stopColor="#9B7658" />
          <stop offset="100%" stopColor="#302720" />
        </linearGradient>

        {/* SHIP ARMOUR */}
        <linearGradient id="resume-ship-armor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E2C5A5" />
          <stop offset="22%" stopColor="#9D8065" />
          <stop offset="55%" stopColor="#554638" />
          <stop offset="100%" stopColor="#211E1B" />
        </linearGradient>

        <linearGradient id="resume-ship-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B99A79" />
          <stop offset="42%" stopColor="#675342" />
          <stop offset="100%" stopColor="#29231E" />
        </linearGradient>

        <linearGradient id="resume-ship-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#78624D" />
          <stop offset="100%" stopColor="#201C19" />
        </linearGradient>

        {/* COCKPIT GLASS */}
        <linearGradient id="resume-ship-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A9C0C5" stopOpacity=".9" />
          <stop offset="45%" stopColor="#263C46" stopOpacity=".95" />
          <stop offset="100%" stopColor="#101820" />
        </linearGradient>

        {/* ENGINE FLAME */}
        <linearGradient id="resume-engine-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF4DE" />
          <stop offset="35%" stopColor="#F0C18E" />
          <stop offset="75%" stopColor="#B87543" stopOpacity=".8" />
          <stop offset="100%" stopColor="#B87543" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="resume-engine-core">
          <stop offset="0%" stopColor="#FFF9E9" />
          <stop offset="30%" stopColor="#F0C18E" stopOpacity=".9" />
          <stop offset="100%" stopColor="#B57E4E" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="resume-engine-glow">
          <stop offset="0%" stopColor="#FFF0D8" stopOpacity=".95" />
          <stop offset="35%" stopColor="#D6AD86" stopOpacity=".55" />
          <stop offset="100%" stopColor="#B57E4E" stopOpacity="0" />
        </radialGradient>

        {/* LIGHTING FILTERS */}
        <filter
          id="resume-engine-blur"
          x="-200%"
          y="-200%"
          width="400%"
          height="400%"
        >
          <feGaussianBlur stdDeviation="7" />
        </filter>

        <filter
          id="resume-soft-glow"
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <path ref={flightPathRef} d={FLIGHT_PATH} fill="none" stroke="none" />

      {/* BACKGROUND ATMOSPHERE */}

      {/* Main ambient depth */}
      <ellipse
        cx="390"
        cy="355"
        rx="480"
        ry="350"
        fill="url(#resume-ambient)"
      />

      {/* Warm nebula behind the spacecraft */}
      <ellipse
        cx="500"
        cy="350"
        rx="250"
        ry="290"
        fill="url(#resume-nebula)"
        filter="url(#resume-soft-glow)"
        opacity=".55"
      />

      {/* Subtle cool shadow on the opposite side */}
      <ellipse
        cx="135"
        cy="300"
        rx="250"
        ry="300"
        fill="url(#resume-cool-depth)"
        filter="url(#resume-soft-glow)"
        opacity=".45"
      />

      {/* Soft warm atmospheric glow */}
      <ellipse
        cx="500"
        cy="350"
        rx="250"
        ry="290"
        fill="#B57E4E"
        opacity=".018"
        filter="url(#resume-soft-glow)"
      />

      {/* Distant stars */}
      {stars.map(([cx, cy, r], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r={r}
          fill="#D6AD86"
          opacity={0.25 + (index % 3) * 0.12}
        />
      ))}

      {/* Additional fine atmospheric stars */}
      <g fill="#E4C5A5">
        <circle cx="80" cy="110" r=".65" opacity=".28" />
        <circle cx="260" cy="80" r=".8" opacity=".22" />
        <circle cx="355" cy="180" r=".55" opacity=".3" />
        <circle cx="575" cy="120" r=".7" opacity=".25" />
        <circle cx="720" cy="240" r=".65" opacity=".2" />
        <circle cx="85" cy="390" r=".7" opacity=".25" />
        <circle cx="340" cy="510" r=".6" opacity=".22" />
        <circle cx="610" cy="530" r=".8" opacity=".25" />
        <circle cx="275" cy="680" r=".6" opacity=".2" />
        <circle cx="700" cy="650" r=".7" opacity=".22" />
      </g>

      {/* FLIGHT ROUTE */}
      <g>
        {/* SOFT ATMOSPHERIC CORRIDOR */}
        <path
          d="
      M 610 560
      C 575 535, 535 475, 455 455
      C 375 435, 310 475, 275 415
      C 235 345, 305 285, 255 220
      C 205 155, 105 130, -85 35
    "
          stroke="#B57E4E"
          strokeWidth="18"
          strokeOpacity=".09"
          strokeLinecap="round"
          fill="none"
          filter="url(#resume-soft-glow)"
        />

        {/* INNER LIGHT CORRIDOR */}
        <path
          d="
      M 610 560
      C 575 535, 535 475, 455 455
      C 375 435, 310 475, 275 415
      C 235 345, 305 285, 255 220
      C 205 155, 105 130, -85 35
    "
          stroke="#D6AD86"
          strokeWidth="3.5"
          strokeOpacity=".12"
          strokeLinecap="round"
          fill="none"
          filter="url(#resume-soft-glow)"
        />

        {/* MAIN FLIGHT TRAJECTORY */}
        <path
          d="
      M 610 560
      C 575 535, 535 475, 455 455
      C 375 435, 310 475, 275 415
      C 235 345, 305 285, 255 220
      C 205 155, 105 130, -85 35
    "
          stroke="#D6AD86"
          strokeWidth="1.4"
          strokeOpacity=".48"
          strokeLinecap="round"
          fill="none"
        />

        {/* SHIP-REACTIVE ATMOSPHERIC GLOW */}
        <g pointerEvents="none">
          {/* Broad moving copper halo */}
          <circle
            cx={reduceMotion ? 610 : flight.x}
            cy={reduceMotion ? 560 : flight.y}
            r={42 + hyperdriveIntensity * 24}
            fill="#B57E4E"
            opacity={0.18 + hyperdriveIntensity * 0.12}
            filter="url(#resume-soft-glow)"
          />

          {/* Inner warm energy core */}
          <circle
            cx={reduceMotion ? 610 : flight.x}
            cy={reduceMotion ? 560 : flight.y}
            r={18 + hyperdriveIntensity * 12}
            fill="#F0D2B2"
            opacity={0.12 + hyperdriveIntensity * 0.16}
            filter="url(#resume-soft-glow)"
          />

          {/* Subtle bright point */}
          <circle
            cx={reduceMotion ? 610 : flight.x}
            cy={reduceMotion ? 560 : flight.y}
            r="4"
            fill="#FFF0D8"
            opacity=".35"
          />
        </g>

        {/* ANIMATED ENERGY SHIMMER */}
        {!reduceMotion && (
          <path
            d="
        M 610 560
        C 575 535, 535 475, 455 455
        C 375 435, 310 475, 275 415
        C 235 345, 305 285, 255 220
        C 205 155, 105 130, -85 35
      "
            stroke="#FFF0D8"
            strokeWidth="2"
            strokeOpacity=".5"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="1 34"
          >
            <animate
              attributeName="stroke-dashoffset"
              values="0;-70"
              dur="4s"
              repeatCount="indefinite"
            />
          </path>
        )}

        {/* TRAVELLING ENERGY PULSES */}
        {[0, 1.5, 3].map((delay, index) => (
          <circle
            key={index}
            r={index === 0 ? 2.5 : 1.8}
            fill="#F0D2B2"
            opacity={index === 0 ? ".95" : ".65"}
            filter="url(#resume-soft-glow)"
          >
            {!reduceMotion && (
              <animateMotion
                dur="5s"
                begin={`${delay}s`}
                repeatCount="indefinite"
                path="
            M 610 560
            C 575 535, 535 475, 455 455
            C 375 435, 310 475, 275 415
            C 235 345, 305 285, 255 220
            C 205 155, 105 130, -85 35
          "
              />
            )}
          </circle>
        ))}

        {/* TINY SECONDARY PARTICLES */}
        {!reduceMotion && (
          <>
            {[
              { delay: "0.8s", duration: "7s", radius: 1 },
              { delay: "2.6s", duration: "6s", radius: 1.2 },
              { delay: "4.2s", duration: "8s", radius: 0.8 },
            ].map((particle, index) => (
              <circle
                key={`route-particle-${index}`}
                r={particle.radius}
                fill="#D6AD86"
                opacity=".65"
              >
                <animateMotion
                  dur={particle.duration}
                  begin={particle.delay}
                  repeatCount="indefinite"
                  path="
              M 610 560
              C 575 535, 535 475, 455 455
              C 375 435, 310 475, 275 415
              C 235 345, 305 285, 255 220
              C 205 155, 105 130, -85 35
            "
                />
              </circle>
            ))}
          </>
        )}
      </g>

      {/* ASTEROID OBSTACLES — SHIP-REACTIVE FIELD */}
      <g>
        {/* UPPER-RIGHT — SMALL FIRST THREAT */}
        <g
          transform={`translate(${550 + asteroidDrift[0].x} ${275 + asteroidDrift[0].y}) rotate(${asteroidDrift[0].rotation}) scale(0.65)`}
        >
          <defs>
            <clipPath id="resume-small-asteroid-clip">
              <path
                d="
        M-48 -20
        L-35 -39
        L-16 -51
        L5 -48
        L24 -57
        L43 -39
        L53 -14
        L58 8
        L42 30
        L22 45
        L-1 52
        L-25 39
        L-46 26
        L-57 5
        L-54 -9
        Z
      "
              />
            </clipPath>

            <radialGradient
              id="resume-small-rock-core"
              cx="38%"
              cy="28%"
              r="78%"
            >
              <stop offset="0%" stopColor="#92785F" />
              <stop offset="45%" stopColor="#5A4B40" />
              <stop offset="100%" stopColor="#242B2E" />
            </radialGradient>
          </defs>

          {/* Irregular elongated asteroid body */}
          <path
            d="
      M-48 -20
      L-35 -39
      L-16 -51
      L5 -48
      L24 -57
      L43 -39
      L53 -14
      L58 8
      L42 30
      L22 45
      L-1 52
      L-25 39
      L-46 26
      L-57 5
      L-54 -9
      Z
    "
            fill="url(#resume-small-rock-core)"
            stroke="#A98769"
            strokeWidth="1.8"
            strokeOpacity=".6"
          />

          <g clipPath="url(#resume-small-asteroid-clip)">
            {/* Raised upper ridge */}
            <path
              d="M-48 -20 L-35 -39 L-16 -51 L-7 -29 L-23 -12 Z"
              fill="#A18469"
              opacity=".55"
            />
            <path
              d="M-16 -51 L5 -48 L24 -57 L43 -39 L17 -27 L-7 -29 Z"
              fill="#B08A68"
              opacity=".42"
            />

            {/* Broken central rock plates */}
            <path
              d="M-23 -12 L-7 -29 L17 -27 L25 -5 L2 7 L-17 8 Z"
              fill="#806650"
              opacity=".78"
            />
            <path
              d="M17 -27 L43 -39 L53 -14 L58 8 L31 16 L25 -5 Z"
              fill="#343A3B"
              opacity=".9"
            />
            <path
              d="M-57 5 L-46 26 L-25 39 L-17 8 L-23 -12 Z"
              fill="#343638"
              opacity=".85"
            />
            <path
              d="M-17 8 L2 7 L31 16 L22 45 L-1 52 L-25 39 Z"
              fill="#6B5746"
              opacity=".75"
            />
            <path
              d="M31 16 L58 8 L42 30 L22 45 Z"
              fill="#272D2F"
              opacity=".9"
            />

            {/* Large impact crater */}
            <ellipse
              cx="3"
              cy="-8"
              rx="12"
              ry="8"
              transform="rotate(-22 3 -8)"
              fill="#24292A"
              stroke="#C19A75"
              strokeWidth="1.8"
              strokeOpacity=".55"
            />
            <ellipse
              cx="3"
              cy="-9"
              rx="7.5"
              ry="4.5"
              transform="rotate(-22 3 -9)"
              fill="#171D20"
              opacity=".9"
            />
            <path
              d="M-7 -12 Q1 -20 12 -14"
              fill="none"
              stroke="#D6AD86"
              strokeWidth="1.4"
              strokeOpacity=".55"
            />

            {/* Secondary crater */}
            <ellipse
              cx="-34"
              cy="12"
              rx="6"
              ry="4"
              transform="rotate(28 -34 12)"
              fill="#252B2D"
              stroke="#B08A68"
              strokeWidth="1.2"
              strokeOpacity=".5"
            />
            <ellipse cx="-34" cy="12" rx="3" ry="2" fill="#171D20" />

            {/* Fracture lines */}
            <path
              d="M-35 -39 L-24 -27 L-23 -12 L-14 -5"
              fill="none"
              stroke="#D6AD86"
              strokeWidth="1.5"
              strokeOpacity=".5"
            />
            <path
              d="M17 -27 L10 -17 L18 -4 L25 -5"
              fill="none"
              stroke="#D6AD86"
              strokeWidth="1.2"
              strokeOpacity=".45"
            />
            <path
              d="M-17 8 L-8 18 L-12 32 L-1 52"
              fill="none"
              stroke="#C19A75"
              strokeWidth="1.3"
              strokeOpacity=".45"
            />
            <path
              d="M31 16 L19 23 L22 45"
              fill="none"
              stroke="#D6AD86"
              strokeWidth="1"
              strokeOpacity=".35"
            />

            {/* Surface pits */}
            <g fill="#171D20">
              <circle cx="-42" cy="-24" r="2.2" />
              <circle cx="-24" cy="-39" r="1.7" />
              <circle cx="-4" cy="-39" r="2" />
              <circle cx="32" cy="-39" r="2.1" />
              <circle cx="43" cy="-17" r="1.8" />
              <circle cx="43" cy="8" r="2.3" />
              <circle cx="12" cy="31" r="2" />
              <circle cx="-12" cy="32" r="1.7" />
              <circle cx="-43" cy="25" r="1.5" />
              <circle cx="-52" cy="-2" r="1.4" />
            </g>

            {/* Small exposed mineral edges */}
            <g fill="#D6AD86" opacity=".65">
              <path d="M-16 -51 L-11 -48 L-18 -45 Z" />
              <path d="M22 -55 L29 -51 L23 -48 Z" />
              <path d="M47 -31 L51 -25 L45 -27 Z" />
              <path d="M45 29 L38 35 L42 25 Z" />
              <path d="M-25 39 L-18 42 L-26 44 Z" />
            </g>
          </g>

          {/* Sharp chipped silhouette highlights */}
          <path
            d="M-35 -39 L-16 -51 L5 -48 M24 -57 L43 -39 L53 -14"
            fill="none"
            stroke="#D6AD86"
            strokeWidth="1.8"
            strokeOpacity=".65"
          />
          <path
            d="M58 8 L42 30 L22 45 L-1 52"
            fill="none"
            stroke="#211F1D"
            strokeWidth="2"
            strokeOpacity=".85"
          />
        </g>

        {/* CENTRE — MAIN THREAT */}
        <g
          transform={`translate(${410 + asteroidDrift[1].x} ${305 + asteroidDrift[1].y}) rotate(${18 + asteroidDrift[1].rotation}) scale(1.5)`}
        >
          <defs>
            <clipPath id="resume-main-asteroid-clip">
              <path
                d="
        M-30 -13
        L-25 -29
        L-13 -39
        L2 -37
        L13 -43
        L27 -32
        L35 -16
        L39 1
        L31 18
        L20 31
        L5 36
        L-11 32
        L-25 27
        L-38 12
        L-36 -3
        Z
      "
              />
            </clipPath>

            <radialGradient
              id="resume-main-rock-core"
              cx="38%"
              cy="30%"
              r="75%"
            >
              <stop offset="0%" stopColor="#88715E" />
              <stop offset="48%" stopColor="#51463D" />
              <stop offset="100%" stopColor="#252B2D" />
            </radialGradient>
          </defs>

          {/* Main irregular asteroid body */}
          <path
            d="
      M-30 -13
      L-25 -29
      L-13 -39
      L2 -37
      L13 -43
      L27 -32
      L35 -16
      L39 1
      L31 18
      L20 31
      L5 36
      L-11 32
      L-25 27
      L-38 12
      L-36 -3
      Z
    "
            fill="url(#resume-main-rock-core)"
            stroke="#A98769"
            strokeWidth="1.2"
            strokeOpacity=".55"
          />

          <g clipPath="url(#resume-main-asteroid-clip)">
            {/* Large angular rock facets */}
            <path
              d="M-30 -13 L-25 -29 L-13 -39 L-5 -20 L-17 -5 Z"
              fill="#A18469"
              opacity=".48"
            />
            <path
              d="M-13 -39 L13 -43 L27 -32 L8 -22 L-5 -20 Z"
              fill="#B08A68"
              opacity=".38"
            />
            <path
              d="M-5 -20 L8 -22 L27 -32 L19 -8 L3 1 Z"
              fill="#79614D"
              opacity=".75"
            />
            <path
              d="M-30 -13 L-17 -5 L-22 13 L-38 12 L-36 -3 Z"
              fill="#34383A"
              opacity=".9"
            />
            <path
              d="M-17 -5 L3 1 L-5 20 L-22 13 Z"
              fill="#77604D"
              opacity=".65"
            />
            <path
              d="M3 1 L19 -8 L35 -16 L39 1 L20 31 L10 17 Z"
              fill="#343A3A"
              opacity=".85"
            />
            <path
              d="M-22 13 L-5 20 L5 36 L-11 32 L-25 27 L-38 12 Z"
              fill="#514337"
              opacity=".8"
            />
            <path
              d="M-5 20 L10 17 L20 31 L5 36 Z"
              fill="#92745B"
              opacity=".38"
            />

            {/* Broken ridges and surface fractures */}
            <path
              d="M-25 -29 L-13 -17 L-5 -20 L8 -22 L13 -31"
              fill="none"
              stroke="#D6AD86"
              strokeWidth="1.1"
              strokeOpacity=".5"
            />
            <path
              d="M-17 -5 L-7 -10 L3 1 L-2 10"
              fill="none"
              stroke="#C19A75"
              strokeWidth=".9"
              strokeOpacity=".55"
            />
            <path
              d="M19 -8 L12 3 L20 12 L31 18"
              fill="none"
              stroke="#C19A75"
              strokeWidth="1"
              strokeOpacity=".4"
            />
            <path
              d="M-22 13 L-13 7 L-5 20 L-11 32"
              fill="none"
              stroke="#D6AD86"
              strokeWidth=".8"
              strokeOpacity=".35"
            />

            {/* Impact crater — upper surface */}
            <ellipse
              cx="-13"
              cy="-22"
              rx="5.8"
              ry="3.8"
              transform="rotate(-24 -13 -22)"
              fill="#282D2E"
              stroke="#C19A75"
              strokeWidth="1"
              strokeOpacity=".55"
            />
            <ellipse
              cx="-14"
              cy="-23"
              rx="3.2"
              ry="1.7"
              transform="rotate(-24 -14 -23)"
              fill="#171D20"
              opacity=".8"
            />

            {/* Impact crater — right face */}
            <ellipse
              cx="19"
              cy="5"
              rx="5"
              ry="3.5"
              transform="rotate(35 19 5)"
              fill="#252A2B"
              stroke="#A98769"
              strokeWidth=".9"
              strokeOpacity=".5"
            />
            <ellipse
              cx="19"
              cy="5"
              rx="2.6"
              ry="1.7"
              transform="rotate(35 19 5)"
              fill="#171C1E"
            />

            {/* Small pits and impact marks */}
            <g fill="#171D20">
              <circle cx="-28" cy="-5" r="1.5" />
              <circle cx="-20" cy="-30" r="1.2" />
              <circle cx="-3" cy="-30" r="1.4" />
              <circle cx="8" cy="-13" r="1.3" />
              <circle cx="29" cy="-22" r="1.6" />
              <circle cx="29" cy="11" r="1.2" />
              <circle cx="3" cy="26" r="1.5" />
              <circle cx="-19" cy="22" r="1.3" />
              <circle cx="-31" cy="8" r="1" />
            </g>

            {/* Tiny mineral highlights */}
            <g fill="#D6AD86" opacity=".6">
              <path d="M-21 -32 L-18 -34 L-16 -31 Z" />
              <path d="M4 -38 L8 -39 L7 -36 Z" />
              <path d="M30 -13 L33 -10 L29 -9 Z" />
              <path d="M13 27 L16 24 L17 28 Z" />
              <path d="M-29 17 L-26 19 L-30 21 Z" />
            </g>
          </g>

          {/* Outer chipped edges */}
          <path
            d="M-25 -29 L-13 -39 L-5 -38 M27 -32 L35 -16 L39 1"
            fill="none"
            stroke="#D6AD86"
            strokeWidth="1"
            strokeOpacity=".65"
          />
          <path
            d="M31 18 L20 31 L5 36 L-11 32"
            fill="none"
            stroke="#241F1B"
            strokeWidth="1.2"
            strokeOpacity=".8"
          />
        </g>

        {/* LOWER-LEFT — FOREGROUND */}
        <g
          transform={`translate(${165 + asteroidDrift[2].x} ${515 + asteroidDrift[2].y}) rotate(${12 + asteroidDrift[2].rotation})`}
        >
          <defs>
            <clipPath id="resume-foreground-asteroid-clip">
              <path
                d="
        M-43 -17
        L-35 -37
        L-22 -45
        L-5 -43
        L13 -49
        L29 -39
        L43 -25
        L52 -7
        L48 12
        L36 31
        L24 43
        L4 51
        L-13 47
        L-31 39
        L-43 25
        L-55 9
        L-52 -5
        Z
      "
              />
            </clipPath>

            <radialGradient
              id="resume-foreground-rock-core"
              cx="35%"
              cy="27%"
              r="80%"
            >
              <stop offset="0%" stopColor="#92775E" />
              <stop offset="42%" stopColor="#5D4C3F" />
              <stop offset="100%" stopColor="#22292C" />
            </radialGradient>
          </defs>

          {/* Main massive irregular body */}
          <path
            d="
      M-43 -17
      L-35 -37
      L-22 -45
      L-5 -43
      L13 -49
      L29 -39
      L43 -25
      L52 -7
      L48 12
      L36 31
      L24 43
      L4 51
      L-13 47
      L-31 39
      L-43 25
      L-55 9
      L-52 -5
      Z
    "
            fill="url(#resume-foreground-rock-core)"
            stroke="#A98769"
            strokeWidth="1.8"
            strokeOpacity=".6"
          />

          <g clipPath="url(#resume-foreground-asteroid-clip)">
            {/* Upper raised geological ridge */}
            <path
              d="M-43 -17 L-35 -37 L-22 -45 L-5 -43 L-13 -20 L-29 -7 Z"
              fill="#A18469"
              opacity=".55"
            />
            <path
              d="M-22 -45 L-5 -43 L13 -49 L29 -39 L12 -23 L-13 -20 Z"
              fill="#B08A68"
              opacity=".42"
            />
            <path
              d="M13 -49 L29 -39 L43 -25 L25 -12 L12 -23 Z"
              fill="#806650"
              opacity=".85"
            />

            {/* Left dark rock shelf */}
            <path
              d="M-43 -17 L-29 -7 L-32 17 L-55 9 L-52 -5 Z"
              fill="#303638"
              opacity=".95"
            />
            <path
              d="M-29 -7 L-13 -20 L12 -23 L5 1 L-12 16 L-32 17 Z"
              fill="#77604D"
              opacity=".7"
            />

            {/* Central fractured rock plates */}
            <path
              d="M-13 -20 L12 -23 L25 -12 L15 8 L5 1 Z"
              fill="#A18469"
              opacity=".38"
            />
            <path
              d="M25 -12 L43 -25 L52 -7 L48 12 L29 19 L15 8 Z"
              fill="#343A3B"
              opacity=".9"
            />
            <path
              d="M-32 17 L-12 16 L5 1 L15 8 L4 29 L-13 47 L-31 39 L-43 25 Z"
              fill="#4A4037"
              opacity=".9"
            />
            <path
              d="M15 8 L29 19 L36 31 L24 43 L4 51 L4 29 Z"
              fill="#92745B"
              opacity=".42"
            />
            <path
              d="M29 19 L48 12 L36 31 L24 43 Z"
              fill="#242B2E"
              opacity=".9"
            />

            {/* Large ancient impact basin */}
            <ellipse
              cx="1"
              cy="-5"
              rx="14"
              ry="10"
              transform="rotate(-24 1 -5)"
              fill="#292D2D"
              stroke="#C19A75"
              strokeWidth="1.8"
              strokeOpacity=".6"
            />
            <ellipse
              cx="1"
              cy="-6"
              rx="9"
              ry="6"
              transform="rotate(-24 1 -6)"
              fill="#171D20"
            />
            <path
              d="M-12 -10 Q-3 -20 11 -14"
              fill="none"
              stroke="#D6AD86"
              strokeWidth="1.5"
              strokeOpacity=".6"
            />
            <path
              d="M-9 1 Q0 6 11 -1"
              fill="none"
              stroke="#92745B"
              strokeWidth="1"
              strokeOpacity=".4"
            />

            {/* Secondary impact craters */}
            <ellipse
              cx="-36"
              cy="-22"
              rx="5.5"
              ry="3.5"
              transform="rotate(-30 -36 -22)"
              fill="#202628"
              stroke="#B08A68"
              strokeWidth="1"
              strokeOpacity=".5"
            />
            <ellipse
              cx="34"
              cy="-8"
              rx="6"
              ry="4"
              transform="rotate(25 34 -8)"
              fill="#202628"
              stroke="#B08A68"
              strokeWidth="1"
              strokeOpacity=".55"
            />
            <ellipse
              cx="-20"
              cy="28"
              rx="6"
              ry="4"
              transform="rotate(20 -20 28)"
              fill="#242A2B"
              stroke="#A98769"
              strokeWidth="1"
              strokeOpacity=".45"
            />
            <ellipse
              cx="20"
              cy="32"
              rx="4.5"
              ry="3"
              transform="rotate(-20 20 32)"
              fill="#202628"
              stroke="#B08A68"
              strokeWidth=".9"
              strokeOpacity=".5"
            />

            {/* Deep geological fractures */}
            <path
              d="M-35 -37 L-25 -25 L-29 -7 L-18 1 L-12 16"
              fill="none"
              stroke="#D6AD86"
              strokeWidth="1.5"
              strokeOpacity=".5"
            />
            <path
              d="M13 -49 L8 -34 L12 -23 L25 -12 L22 0"
              fill="none"
              stroke="#D6AD86"
              strokeWidth="1.4"
              strokeOpacity=".55"
            />
            <path
              d="M-12 16 L-3 23 L-13 47"
              fill="none"
              stroke="#C19A75"
              strokeWidth="1.5"
              strokeOpacity=".5"
            />
            <path
              d="M15 8 L10 20 L24 43"
              fill="none"
              stroke="#D6AD86"
              strokeWidth="1.2"
              strokeOpacity=".4"
            />
            <path
              d="M29 19 L39 12 L48 12"
              fill="none"
              stroke="#C19A75"
              strokeWidth="1"
              strokeOpacity=".4"
            />

            {/* Fine branching cracks */}
            <path
              d="M-29 -7 L-39 -2 L-44 8 M-18 1 L-7 -4"
              fill="none"
              stroke="#D6AD86"
              strokeWidth=".8"
              strokeOpacity=".4"
            />
            <path
              d="M8 -34 L-1 -30 L-5 -22"
              fill="none"
              stroke="#D6AD86"
              strokeWidth=".8"
              strokeOpacity=".45"
            />

            {/* Small impact pits */}
            <g fill="#171D20">
              <circle cx="-43" cy="-11" r="2" />
              <circle cx="-28" cy="-34" r="1.8" />
              <circle cx="-9" cy="-37" r="2.2" />
              <circle cx="21" cy="-36" r="1.8" />
              <circle cx="43" cy="-20" r="2" />
              <circle cx="43" cy="5" r="1.7" />
              <circle cx="29" cy="28" r="1.6" />
              <circle cx="1" cy="39" r="2" />
              <circle cx="-33" cy="29" r="1.8" />
              <circle cx="-49" cy="5" r="1.4" />
              <circle cx="12" cy="16" r="1.3" />
            </g>

            {/* Exposed mineral fragments */}
            <g fill="#D6AD86" opacity=".65">
              <path d="M-22 -45 L-17 -43 L-25 -39 Z" />
              <path d="M9 -47 L16 -46 L12 -42 Z" />
              <path d="M38 -30 L44 -24 L38 -26 Z" />
              <path d="M48 7 L43 14 L44 6 Z" />
              <path d="M20 41 L27 36 L25 43 Z" />
              <path d="M-31 37 L-25 40 L-32 43 Z" />
            </g>
          </g>

          {/* Chipped outer ridges */}
          <path
            d="M-35 -37 L-22 -45 L-5 -43 M13 -49 L29 -39 L43 -25"
            fill="none"
            stroke="#D6AD86"
            strokeWidth="1.7"
            strokeOpacity=".65"
          />
          <path
            d="M52 -7 L48 12 L36 31 L24 43"
            fill="none"
            stroke="#211F1D"
            strokeWidth="2"
            strokeOpacity=".85"
          />
          <path
            d="M-31 39 L-43 25 L-55 9"
            fill="none"
            stroke="#C19A75"
            strokeWidth="1.2"
            strokeOpacity=".4"
          />
        </g>

        {/* LOWER-RIGHT — INCOMING ROCK */}
        <g
          transform={`translate(${500 + asteroidDrift[3].x} ${580 + asteroidDrift[3].y}) rotate(${-20 + asteroidDrift[3].rotation})`}
        >
          <defs>
            <clipPath id="resume-lower-right-asteroid-clip">
              <path
                d="
        M-34 -20
        Q-34 -27 -26 -30
        L-9 -33
        Q-5 -35 1 -32
        L23 -29
        Q31 -28 33 -20
        L36 -5
        Q39 1 34 9
        L27 25
        Q24 32 15 31
        L-7 35
        Q-15 37 -20 30
        L-33 18
        Q-39 12 -36 4
        Z
      "
              />
            </clipPath>

            <radialGradient
              id="resume-lower-right-rock-core"
              cx="35%"
              cy="25%"
              r="85%"
            >
              <stop offset="0%" stopColor="#A98A70" />
              <stop offset="48%" stopColor="#655343" />
              <stop offset="100%" stopColor="#29231F" />
            </radialGradient>
          </defs>

          {/* Main softened rectangular body */}
          <path
            d="
      M-34 -20
      Q-34 -27 -26 -30
      L-9 -33
      Q-5 -35 1 -32
      L23 -29
      Q31 -28 33 -20
      L36 -5
      Q39 1 34 9
      L27 25
      Q24 32 15 31
      L-7 35
      Q-15 37 -20 30
      L-33 18
      Q-39 12 -36 4
      Z
    "
            fill="url(#resume-lower-right-rock-core)"
            stroke="#B18D6C"
            strokeOpacity=".65"
            strokeWidth="1.3"
          />

          <g clipPath="url(#resume-lower-right-asteroid-clip)">
            {/* Broad upper slab */}
            <path
              d="M-36 -25 L-9 -34 L8 -25 L2 -8 L-17 -5 L-36 -10 Z"
              fill="#C0A080"
              opacity=".35"
            />

            {/* Right-side angular face */}
            <path
              d="M8 -25 L34 -25 L39 -5 L23 8 L2 -8 Z"
              fill="#8D7158"
              opacity=".55"
            />

            {/* Lower dark face */}
            <path
              d="M-17 -5 L2 -8 L23 8 L27 29 L3 39 L-20 29 L-36 12 Z"
              fill="#211D1A"
              opacity=".65"
            />

            {/* Flat central fracture plate */}
            <path
              d="M-17 -5 L2 -8 L23 8 L8 19 L-13 15 L-27 5 Z"
              fill="#B09578"
              opacity=".28"
            />

            {/* Layered chipped edge */}
            <path
              d="M-34 -20 L-25 -13 L-17 -5 L-27 5 L-36 4"
              fill="none"
              stroke="#D1AD87"
              strokeWidth="2"
              opacity=".55"
            />

            <path
              d="M8 -25 L4 -12 L2 -8 L13 -1 L23 8"
              fill="none"
              stroke="#D5B18B"
              strokeWidth="1.5"
              opacity=".65"
            />

            {/* Deep geological cracks */}
            <path
              d="M-17 -5 L-10 4 L-13 15 L-5 24"
              fill="none"
              stroke="#211B17"
              strokeWidth="2"
              opacity=".9"
            />

            <path
              d="M23 8 L12 13 L8 19 L3 29"
              fill="none"
              stroke="#2A211B"
              strokeWidth="2"
              opacity=".85"
            />

            <path
              d="M-9 -27 L-5 -17 L-10 -10"
              fill="none"
              stroke="#D8B997"
              strokeWidth="1"
              opacity=".5"
            />

            {/* Small impact pits */}
            <ellipse
              cx="-23"
              cy="-19"
              rx="4"
              ry="2.5"
              fill="#211B17"
              opacity=".7"
            />
            <ellipse
              cx="-22"
              cy="-20"
              rx="2"
              ry="1"
              fill="#C7A17C"
              opacity=".45"
            />

            <ellipse
              cx="19"
              cy="-14"
              rx="5"
              ry="3.5"
              fill="#211B17"
              opacity=".7"
            />
            <ellipse
              cx="18"
              cy="-15"
              rx="2.5"
              ry="1.2"
              fill="#D0AA83"
              opacity=".35"
            />

            <ellipse
              cx="17"
              cy="23"
              rx="3"
              ry="2"
              fill="#171412"
              opacity=".75"
            />

            {/* Surface chips */}
            <path d="M-2 -23 L3 -20 L0 -16 Z" fill="#D6B18C" opacity=".65" />
            <path d="M28 3 L32 0 L30 8 Z" fill="#C5A17D" opacity=".6" />
            <path d="M-29 14 L-24 17 L-27 20 Z" fill="#B18C6C" opacity=".55" />

            {/* Fine surface striations */}
            <path
              d="M-4 2 L3 5 M-2 7 L5 10 M11 -20 L19 -18 M-25 24 L-17 28"
              stroke="#D5B18A"
              strokeWidth=".8"
              opacity=".35"
              fill="none"
            />
          </g>

          {/* Edge highlights */}
          <path
            d="M-26 -30 L-9 -33 Q-5 -35 1 -32 L23 -29"
            fill="none"
            stroke="#E0BE9A"
            strokeWidth="1.2"
            opacity=".55"
          />

          <path
            d="M27 25 Q24 32 15 31 L-7 35"
            fill="none"
            stroke="#B18B69"
            strokeWidth="1"
            opacity=".4"
          />
        </g>
      </g>

      {/* MAJOR WRECKAGE — DESTROYED ORBITAL SPACE STATION */}
      <g transform="translate(50 305) rotate(-18) scale(0.85)">
        {/* CENTRAL STRUCTURAL TRUSS */}
        <path
          d="M-145 0 L-105 0 L-75 -12 L75 -12 L112 0 L132 0"
          fill="none"
          stroke="#806650"
          strokeWidth="8"
        />
        <path
          d="M-145 0 L-105 0 L-75 12 L75 12 L112 0 L132 0"
          fill="none"
          stroke="#55483F"
          strokeWidth="7"
        />
        <path
          d="M-105 0 L-75 -12 L-75 12 L-105 0
       M-45 -12 L-25 0 L-45 12
       M45 -12 L65 0 L45 12
       M75 -12 L95 0 L75 12"
          fill="none"
          stroke="#B08A68"
          strokeOpacity=".65"
          strokeWidth="2"
        />

        {/* UPPER SOLAR ARRAY — DAMAGED */}
        <g transform="translate(10 -68) rotate(-5)">
          <path
            d="M-62 -48 L-5 -48 L0 -39 L-9 -13 L-62 -13 Z"
            fill="#253238"
            stroke="#A98769"
            strokeWidth="2"
          />
          <path
            d="M8 -48 L64 -48 L64 -15 L17 -15 L5 -30 Z"
            fill="#253238"
            stroke="#A98769"
            strokeWidth="2"
          />
          <path
            d="M-43 -48 V-13 M-23 -48 V-13
         M-62 -30 H-5
         M29 -48 V-15 M47 -48 V-15
         M8 -31 H64"
            fill="none"
            stroke="#B08A68"
            strokeOpacity=".65"
          />
          <path
            d="M64 -48 L76 -41 L67 -29 L78 -20 L64 -15"
            fill="#343A3B"
            stroke="#A98769"
            strokeWidth="2"
          />
          <path
            d="M-5 -39 L8 -30 L-9 -13"
            fill="none"
            stroke="#D6AD86"
            strokeOpacity=".5"
            strokeWidth="2"
          />
          {/* Cracked panel */}
          <path
            d="M-23 -30 L-12 -24 L-17 -13"
            fill="none"
            stroke="#D6AD86"
            strokeOpacity=".45"
            strokeWidth="1.2"
          />
        </g>

        {/* LOWER SOLAR ARRAY */}
        <g transform="translate(15 68) rotate(4)">
          <rect
            x="-62"
            y="13"
            width="126"
            height="35"
            fill="#253238"
            stroke="#A98769"
            strokeWidth="2"
          />
          <path
            d="M-40 13 V48 M-17 13 V48 M6 13 V48
         M29 13 V48 M-62 30 H64"
            fill="none"
            stroke="#B08A68"
            strokeOpacity=".65"
            strokeWidth="1.2"
          />
          <path
            d="M49 48 L64 48 L64 33 L51 39 Z"
            fill="#211F1D"
            stroke="#A98769"
            strokeOpacity=".5"
          />
          <path
            d="M-62 13 L-49 20 L-62 30"
            fill="none"
            stroke="#D6AD86"
            strokeOpacity=".35"
          />
        </g>

        {/* MAIN HABITATION CYLINDER */}
        <g>
          <path
            d="M-91 -29 L-78 -39 L66 -39 L91 -26
         L91 26 L66 39 L-78 39 L-91 29 Z"
            fill="#55483F"
            stroke="#B08A68"
            strokeWidth="2"
          />
          <path
            d="M-78 -39 L66 -39 L66 39 L-78 39 Z"
            fill="#665346"
            stroke="#92745D"
            strokeOpacity=".6"
          />

          {/* Structural ribs */}
          <path
            d="M-48 -39 V39 M-12 -39 V39
         M24 -39 V39 M60 -39 V39"
            stroke="#332C28"
            strokeWidth="4"
          />
          <path
            d="M-44 -35 V35 M-8 -35 V35 M28 -35 V35"
            stroke="#D6AD86"
            strokeOpacity=".18"
            strokeWidth="1.5"
          />

          {/* Observation windows */}
          <g fill="#1C292C" stroke="#B08A68" strokeOpacity=".65">
            <rect x="-36" y="-24" width="13" height="7" rx="2" />
            <rect x="-4" y="-24" width="13" height="7" rx="2" />
            <rect x="28" y="-24" width="13" height="7" rx="2" />
            <rect x="-36" y="17" width="13" height="7" rx="2" />
            <rect x="-4" y="17" width="13" height="7" rx="2" />
            <rect x="28" y="17" width="13" height="7" rx="2" />
          </g>

          {/* Access panels and surface markings */}
          <g fill="none" stroke="#D6AD86" strokeOpacity=".35">
            <rect x="-70" y="-12" width="12" height="24" rx="2" />
            <rect x="69" y="-12" width="12" height="24" rx="2" />
            <path d="M-67 -5 H-61 M-67 0 H-61 M-67 5 H-61" />
            <path d="M72 -5 H78 M72 0 H78 M72 5 H78" />
            <path d="M-30 -32 H-20 M-30 32 H-20 M38 -32 H48" />
          </g>

          {/* Damaged hull plating */}
          <path
            d="M-78 -39 L-59 -39 L-67 -29 L-78 -26 Z"
            fill="#806650"
            opacity=".7"
          />
          <path
            d="M45 39 L66 39 L57 29 L47 32 Z"
            fill="#34302B"
            stroke="#A98769"
            strokeOpacity=".4"
          />
        </g>

        {/* LEFT DOCKING MODULE */}
        <g>
          <path
            d="M-91 -19 L-111 -19 L-121 -10 L-121 10
         L-111 19 L-91 19 Z"
            fill="#393431"
            stroke="#A98769"
            strokeWidth="2"
          />
          <ellipse
            cx="-120"
            cy="0"
            rx="7"
            ry="15"
            fill="#242321"
            stroke="#B08A68"
            strokeWidth="2"
          />
          <ellipse cx="-121" cy="0" rx="3" ry="9" fill="#806650" />
          <path
            d="M-110 -12 V12 M-102 -15 V15"
            stroke="#D6AD86"
            strokeOpacity=".3"
          />
        </g>

        {/* RIGHT DOCKING MODULE — SHORTENED */}
        <g>
          <path
            d="M91 -15 L105 -15 L113 -8 L113 8
         L105 15 L91 15 Z"
            fill="#393431"
            stroke="#A98769"
            strokeWidth="2"
          />
          <ellipse
            cx="112"
            cy="0"
            rx="5"
            ry="11"
            fill="#242321"
            stroke="#B08A68"
            strokeWidth="2"
          />
          <ellipse cx="113" cy="0" rx="2.5" ry="6" fill="#806650" />
        </g>

        {/* COMMUNICATIONS DISH — PULLED INWARD */}
        <g transform="translate(103 -48) rotate(-20)">
          <path
            d="M-18 0 Q0 -27 18 0 Q0 20 -18 0 Z"
            fill="#665346"
            stroke="#B08A68"
            strokeWidth="2"
          />
          <path
            d="M-14 -2 Q0 -16 14 -2 M0 -14 L0 5"
            fill="none"
            stroke="#D6AD86"
            strokeOpacity=".6"
            strokeWidth="1.5"
          />
          <path d="M0 5 L0 19" stroke="#A98769" strokeWidth="3" />
          <circle cx="0" cy="0" r="3" fill="#D6AD86" />
        </g>

        {/* DAMAGED ANTENNA MAST */}
        <path
          d="M-5 -39 L-5 -65 L-16 -79 L-9 -87"
          fill="none"
          stroke="#A98769"
          strokeWidth="3"
        />
        <path
          d="M-16 -79 L-27 -85 M-16 -79 L-3 -84"
          stroke="#D6AD86"
          strokeWidth="1.5"
        />

        {/* AUXILIARY LIFE-SUPPORT MODULE */}
        <g transform="translate(-65 53) rotate(-8)">
          <path
            d="M-25 -12 L-17 -21 L17 -21 L27 -10
         L24 12 L13 20 L-20 16 L-28 5 Z"
            fill="#45403A"
            stroke="#A98769"
            strokeWidth="2"
          />
          <path
            d="M-17 -21 L17 -21 L12 -5 L-12 -5 Z"
            fill="#806650"
            opacity=".65"
          />
          <path
            d="M-12 -5 L12 -5 L13 16"
            fill="none"
            stroke="#D6AD86"
            strokeOpacity=".35"
          />
          <rect x="-8" y="0" width="13" height="7" rx="2" fill="#1C292C" />
          <path
            d="M-20 8 L-12 12 M16 -12 L21 -7"
            stroke="#D6AD86"
            strokeOpacity=".4"
          />
        </g>

        {/* LOWER DOCKING CONNECTOR — SHORTER */}
        <g transform="translate(38 54)">
          <path
            d="M-11 -7 L11 -7 L16 0 L11 7 L-11 7 L-16 0 Z"
            fill="#393431"
            stroke="#A98769"
            strokeWidth="2"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="7"
            ry="4"
            fill="#211F1D"
            stroke="#B08A68"
          />
          <path
            d="M0 7 L0 17 L-6 22"
            fill="none"
            stroke="#92745D"
            strokeWidth="3"
          />
        </g>

        {/* EXTERNAL COOLING RADIATORS */}
        <g transform="translate(-5 39)">
          <path
            d="M-28 0 L28 0 L35 9 L-35 9 Z"
            fill="#343A3B"
            stroke="#A98769"
            strokeWidth="1.5"
          />
          <path
            d="M-23 2 V7 M-12 2 V7 M-1 2 V7
         M10 2 V7 M21 2 V7"
            stroke="#D6AD86"
            strokeOpacity=".65"
            strokeWidth="2"
          />
        </g>

        {/* BROKEN SIDE SOLAR ARRAY — REDUCED */}
        <g transform="translate(119 12) rotate(12)">
          <path
            d="M0 -13 L27 -19 L32 -6 L6 0 Z"
            fill="#253238"
            stroke="#A98769"
            strokeWidth="1.5"
          />
          <path
            d="M6 0 L22 5 L27 16 L12 20 L3 12 Z"
            fill="#253238"
            stroke="#A98769"
            strokeWidth="1.5"
          />
          <path
            d="M9 -11 L13 -1 M20 -14 L24 -4 M8 8 L19 14"
            stroke="#B08A68"
            strokeWidth="1"
          />
        </g>

        {/* EXPOSED MECHANICAL TRUSS — RIGHT SIDE TRIMMED */}
        <g fill="none" stroke="#A98769" strokeWidth="2">
          <path d="M-95 25 L-113 42 L-129 36 L-140 48" />
          <path d="M-113 42 L-105 56 L-121 68" />
          <path d="M-129 36 L-121 68" />
          <path d="M105 18 L119 27 L128 23" />
          <path d="M119 27 L117 39" />
        </g>

        {/* DAMAGED COMMUNICATIONS HARDWARE */}
        <g transform="translate(125 -53)">
          <path
            d="M0 0 L11 -14 L20 -10 L15 1 Z"
            fill="#665346"
            stroke="#A98769"
            strokeWidth="1.5"
          />
          <path
            d="M10 -13 L17 -25 L27 -29"
            fill="none"
            stroke="#B08A68"
            strokeWidth="2"
          />
          <path
            d="M17 -25 L13 -32 M17 -25 L26 -20"
            stroke="#D6AD86"
            strokeWidth="1.5"
          />
        </g>

        {/* SMALL EXTERNAL MECHANICAL PODS */}
        <g fill="#55483F" stroke="#A98769" strokeWidth="1.5">
          <path d="M-113 -28 L-127 -33 L-137 -24 L-130 -12 L-114 -14 Z" />
          <path d="M91 43 L104 39 L111 49 L105 59 L92 56 Z" />
        </g>

        {/* EXPOSED CABLES */}
        <g fill="none" stroke="#92745D" strokeWidth="1.5" strokeLinecap="round">
          <path d="M-75 39 Q-88 53 -78 65 L-91 75" />
          <path d="M80 -31 Q94 -40 101 -30 L112 -35" />
          <path d="M-30 55 L-39 69 L-25 78" />
        </g>

        {/* LOOSE STRUCTURAL FRAGMENTS */}
        <g fill="#806650" stroke="#A98769" strokeOpacity=".5">
          <path d="M-150 -23 L-141 -32 L-132 -25 L-140 -17 Z" />
          <path d="M125 48 L134 42 L140 50 L132 57 Z" />
        </g>
      </g>

      {/* ORBITAL STATION — LOOSE DEBRIS IN FLIGHT PATH */}

      {/* FRAGMENT 01 — LARGE BROKEN PANEL */}
      <g
        transform={`translate(${stationDrift[0].x} ${stationDrift[0].y}) rotate(${stationDrift[0].rotation} 350 430)`}
      >
        <g transform="translate(350 430) rotate(-24)">
          <path
            d="M-19 -10 L8 -15 L23 -3 L17 12 L-12 14 L-25 2 Z"
            fill="#343A3B"
            stroke="#A98769"
            strokeWidth="1.6"
          />
          <path d="M-19 -10 L8 -15 L3 -2 L-12 14" fill="#665346" opacity=".8" />
          <path
            d="M-10 -7 L8 -9 L14 1"
            fill="none"
            stroke="#D6AD86"
            strokeOpacity=".5"
          />
          <path
            d="M-25 2 L-32 8 L-23 12"
            fill="none"
            stroke="#A98769"
            strokeWidth="2"
          />
        </g>
      </g>

      {/* FRAGMENT 02 — BROKEN SOLAR PANEL SECTION */}
      <g
        transform={`translate(${stationDrift[1].x} ${stationDrift[1].y}) rotate(${stationDrift[1].rotation} 280 355)`}
      >
        <g transform="translate(280 355) rotate(18)">
          <path
            d="M-23 -12 L14 -17 L25 -5 L18 13 L-16 16 L-27 2 Z"
            fill="#253238"
            stroke="#A98769"
            strokeWidth="1.5"
          />
          <path
            d="M-13 -14 L-8 13 M2 -15 L7 14 M-24 0 L22 -2"
            fill="none"
            stroke="#B08A68"
            strokeOpacity=".7"
            strokeWidth="1"
          />
          <path
            d="M14 -17 L28 -25 L25 -5"
            fill="none"
            stroke="#D6AD86"
            strokeWidth="2"
          />
        </g>
      </g>

      {/* FRAGMENT 03 — TORN METAL TRUSS */}
      <g
        transform={`translate(${stationDrift[2].x} ${stationDrift[2].y}) rotate(${stationDrift[2].rotation} 230 245)`}
      >
        <g transform="translate(230 245) rotate(-32)">
          <path
            d="M-24 -3 L-8 -9 L7 -2 L24 -11"
            fill="none"
            stroke="#806650"
            strokeWidth="5"
            strokeLinecap="square"
          />
          <path
            d="M-8 -9 L-4 12 L13 19"
            fill="none"
            stroke="#55483F"
            strokeWidth="4"
          />
          <path
            d="M-24 -3 L-30 -12 M24 -11 L31 -18"
            fill="none"
            stroke="#D6AD86"
            strokeWidth="2"
          />
          <circle cx="-4" cy="12" r="3" fill="#B08A68" />
        </g>
      </g>

      {/* FRAGMENT 04 — SMALL HULL SHARD */}
      <g
        transform={`translate(${stationDrift[3].x} ${stationDrift[3].y}) rotate(${stationDrift[3].rotation} 190 175)`}
      >
        <g transform="translate(190 175) rotate(20)">
          <path
            d="M-13 -8 L5 -15 L17 -4 L11 12 L-7 15 L-19 3 Z"
            fill="#665346"
            stroke="#A98769"
            strokeWidth="1.5"
          />
          <path d="M-13 -8 L5 -15 L2 -2 L-7 15" fill="#806650" opacity=".65" />
          <path
            d="M-7 15 L-17 22 L-19 3"
            fill="none"
            stroke="#D6AD86"
            strokeOpacity=".45"
          />
        </g>
      </g>

      {/* SPACE DEBRIS — ABANDONED WRECKAGE */}

      {/* DISTANT BROKEN SPACECRAFT SILHOUETTE */}
      <motion.g
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, -18, -32, -32, 0],
                y: [0, 8, 12, 12, 0],
                rotate: [0, 2, 3, 3, 0],
              }
        }
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <g transform="translate(625 135) rotate(-24)" opacity=".28">
          {/* Broken central hull */}
          <path
            d="M-39 -7 L-25 -17 L-7 -20 L12 -14 L28 -3 L25 7 L12 13 L-8 9 L-23 20 L-40 12 L-46 3 Z"
            fill="#665346"
            stroke="#A98769"
            strokeOpacity=".45"
            strokeWidth="1"
          />

          {/* Upper hull armor */}
          <path
            d="M-25 -17 L-7 -20 L12 -14 L3 -6 L-17 -5 Z"
            fill="#A08062"
            opacity=".65"
          />

          {/* Lower damaged hull plating */}
          <path d="M-23 4 L-8 9 L-23 20 L-40 12 L-34 5 Z" fill="#302923" />

          {/* Torn left wing */}
          <path
            d="M-25 -12 L-48 -35 L-44 -19 L-59 -12 L-47 -6 L-54 4 L-31 3 Z"
            fill="#55483F"
            stroke="#A98769"
            strokeOpacity=".45"
          />

          {/* Wing armor segments */}
          <path
            d="M-46 -30 L-35 -20 L-45 -16 L-53 -12 Z"
            fill="#A08062"
            opacity=".6"
          />
          <path d="M-47 -6 L-32 -9 L-31 3 L-54 4 Z" fill="#302923" />

          {/* Exposed central spine */}
          <path
            d="M-10 -13 L-5 -4 L14 -2 L23 2"
            fill="none"
            stroke="#D6AD86"
            strokeWidth="2"
            strokeOpacity=".55"
          />

          {/* Cockpit / broken command section */}
          <path
            d="M-3 -17 L10 -13 L17 -5 L4 -5 L-5 -9 Z"
            fill="#B18B69"
            opacity=".55"
          />
          <path
            d="M-3 -17 L4 -5 L-5 -9"
            fill="none"
            stroke="#D6AD86"
            strokeWidth="1"
            opacity=".5"
          />

          {/* Detached right-side armor panel */}
          <path
            d="M27 -3 L44 -19 L55 -13 L51 -2 L42 13 L26 14 L17 8 Z"
            fill="#806650"
            stroke="#B18B69"
            strokeOpacity=".5"
          />
          <path
            d="M27 -3 L44 -19 L40 -5 L26 14"
            fill="none"
            stroke="#D6AD86"
            strokeWidth="1"
            strokeOpacity=".5"
          />

          {/* Broken rear stabilizer */}
          <path
            d="M-37 8 L-49 20 L-34 17 L-24 12"
            fill="#55483F"
            stroke="#A98769"
            strokeOpacity=".4"
          />

          {/* Structural fractures */}
          <path
            d="M-17 -5 L-10 1 L-14 8 M7 -5 L12 2 L8 9 M-35 -13 L-28 -7"
            fill="none"
            stroke="#211C18"
            strokeWidth="1.5"
          />

          {/* Exposed frame ribs */}
          <path
            d="M-8 10 L-2 18 L5 11 M16 8 L23 17 L28 10"
            fill="none"
            stroke="#C19B75"
            strokeWidth="1.2"
            strokeOpacity=".55"
          />

          {/* Small missing-material gaps */}
          <path d="M-45 2 L-39 -2 L-34 5 L-43 7 Z" fill="#151311" />
          <path d="M19 -14 L26 -10 L22 -5 L17 -9 Z" fill="#171411" />
        </g>
      </motion.g>

      {/* DETACHED ENGINE NACELLE */}
      <motion.g
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 12, 22, 22, 0],
                y: [0, -8, -12, -12, 0],
                rotate: [0, -2, -4, -4, 0],
              }
        }
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <g transform="translate(35 575) rotate(28)" opacity=".55">
          {/* Main cylindrical engine housing */}
          <path
            d="M-35 -10 L-27 -19 L-13 -21 L17 -17 L30 -10 L34 -1 L30 12 L18 19 L-19 14 L-34 5 Z"
            fill="#55483F"
            stroke="#A98769"
            strokeOpacity=".65"
            strokeWidth="1.2"
          />

          {/* Top armor casing */}
          <path
            d="M-27 -19 L-13 -21 L17 -17 L8 -8 L-17 -8 L-34 -3 Z"
            fill="#A08062"
            opacity=".55"
          />

          {/* Lower shadowed casing */}
          <path
            d="M-34 5 L-19 14 L18 19 L30 12 L22 6 L-8 3 Z"
            fill="#302923"
            opacity=".9"
          />

          {/* Engine body longitudinal seams */}
          <path
            d="M-15 -17 L-11 -7 L-14 5 M-3 -15 L1 -5 L-1 9 M12 -13 L15 -4 L13 12"
            fill="none"
            stroke="#D6AD86"
            strokeOpacity=".4"
            strokeWidth="1"
          />

          {/* Exposed engine ring */}
          <path
            d="M21 -13 L31 -9 L36 -1 L33 11 L24 17 L17 11 L18 -5 Z"
            fill="#332C28"
            stroke="#B57E4E"
            strokeWidth="1.5"
            strokeOpacity=".85"
          />

          <ellipse
            cx="29"
            cy="1"
            rx="6"
            ry="10"
            fill="#171513"
            stroke="#A98769"
            strokeWidth="1"
          />

          <ellipse
            cx="30"
            cy="1"
            rx="3.5"
            ry="6.5"
            fill="#92745D"
            opacity=".75"
          />

          <ellipse
            cx="31"
            cy="1"
            rx="1.5"
            ry="4"
            fill="#D6AD86"
            opacity=".35"
          />

          {/* Broken upper plating */}
          <path
            d="M-22 -19 L-9 -28 L4 -20 L-1 -10 L-26 -7 Z"
            fill="#806650"
            stroke="#B18B69"
            strokeOpacity=".5"
          />

          <path
            d="M-9 -28 L-1 -10 L-12 -12"
            fill="none"
            stroke="#D6AD86"
            strokeWidth="1"
            opacity=".55"
          />

          {/* Missing side panel */}
          <path d="M-30 -2 L-21 1 L-18 10 L-31 7 Z" fill="#211C18" />

          {/* Exposed internal pipework */}
          <path
            d="M-16 10 L-8 17 L2 13 L8 17"
            fill="none"
            stroke="#D6AD86"
            strokeWidth="1.3"
            strokeOpacity=".6"
          />

          <path
            d="M-4 14 L-1 19 M5 13 L11 18"
            fill="none"
            stroke="#A98769"
            strokeWidth="1"
          />

          {/* Small mounting brackets */}
          <path
            d="M-18 -17 L-14 -23 L-8 -21 M7 -16 L12 -21 L17 -17"
            fill="none"
            stroke="#C5A17D"
            strokeWidth="1.3"
            opacity=".65"
          />

          {/* Impact damage */}
          <path d="M-28 -10 L-23 -7 L-26 -3 Z" fill="#211B17" />
          <path d="M7 8 L12 5 L14 11 Z" fill="#211B17" />
        </g>
      </motion.g>

      {/* FLOATING BROKEN HULL PLATING */}
      <motion.g
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, -12, -20, -20, 0],
                y: [0, 5, 9, 9, 0],
                rotate: [0, 3, 5, 5, 0],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <g transform="translate(455 145) rotate(18)" opacity=".48">
          {/* Main armor fragment */}
          <path
            d="M-29 -12 L-19 -22 L-2 -25 L15 -17 L26 -5 L23 11 L9 20 L-13 17 L-26 8 L-33 -2 Z"
            fill="#665346"
            stroke="#A98769"
            strokeWidth="1.2"
            strokeOpacity=".6"
          />

          {/* Raised armor ridge */}
          <path
            d="M-19 -22 L-2 -25 L15 -17 L5 -7 L-12 -9 Z"
            fill="#A08062"
            opacity=".7"
          />

          {/* Recessed lower panel */}
          <path
            d="M-12 -9 L5 -7 L23 11 L9 20 L-13 17 L-26 8 Z"
            fill="#302923"
            opacity=".8"
          />

          {/* Internal structural rib */}
          <path
            d="M-2 -25 L-3 -13 L-12 -9 L-7 1 L-13 17"
            fill="none"
            stroke="#D6AD86"
            strokeWidth="1.2"
            strokeOpacity=".5"
          />

          {/* Cracked armor */}
          <path
            d="M5 -7 L12 -1 L8 7 L23 11"
            fill="none"
            stroke="#201A16"
            strokeWidth="1.5"
          />

          {/* Detached corner */}
          <path
            d="M-26 8 L-36 19 L-20 17 L-13 17"
            fill="#55483F"
            stroke="#A98769"
            strokeOpacity=".5"
          />

          {/* Torn edge */}
          <path
            d="M15 -17 L25 -23 L29 -13 L23 -5"
            fill="#806650"
            stroke="#A98769"
            strokeOpacity=".5"
          />

          {/* Panel fasteners */}
          <circle cx="-16" cy="-15" r="1.5" fill="#D6AD86" opacity=".6" />
          <circle cx="13" cy="-12" r="1.5" fill="#D6AD86" opacity=".55" />
          <circle cx="14" cy="12" r="1.3" fill="#D6AD86" opacity=".5" />

          {/* Surface scratches */}
          <path
            d="M-20 -3 L-13 0 M-17 3 L-10 6 M8 -17 L14 -13"
            fill="none"
            stroke="#D6AD86"
            strokeWidth=".8"
            opacity=".4"
          />
        </g>
      </motion.g>

      {/* SMALL DETACHED METAL FRAGMENTS */}
      <g fill="#92745D" opacity=".55">
        <path d="M565 390 L577 380 L591 386 L585 399 L572 403 Z" />
        <path d="M205 290 L214 278 L226 282 L224 295 L211 301 Z" />
        <path d="M390 580 L400 568 L412 574 L408 587 L396 591 Z" />
        <path d="M-40 270 L-29 260 L-17 266 L-22 279 L-35 282 Z" />

        {/* Additional tiny armor chips */}
        <path d="M548 374 L555 367 L562 371 L558 379 Z" />
        <path d="M238 312 L245 304 L252 308 L247 316 Z" />
        <path d="M365 554 L373 547 L380 552 L374 559 Z" />
        <path d="M-58 293 L-50 286 L-44 291 L-49 298 Z" />
      </g>

      {/* THIN FLOATING CABLES / STRUCTURAL FRAGMENTS */}
      <g
        fill="none"
        stroke="#92745D"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity=".4"
      >
        <path d="M510 405 Q526 420 514 438 L529 450" />
        <path d="M165 590 Q181 575 193 591 L202 603" />
        <path d="M-20 145 L-7 157 L-13 170" />

        {/* Exposed wiring branches */}
        <path d="M514 438 Q501 447 506 458" />
        <path d="M193 591 L188 605 L197 612" />
        <path d="M-7 157 Q4 165 1 177" />
      </g>

      {/* BACKGROUND DEPTH — DISTANT SPACE */}

      {/* DISTANT ASTEROID CLUSTER — UPPER LEFT */}
      <g transform="translate(0 0)" opacity=".22">
        <path
          d="M179 113 L185 99 L198 91 L215 96 L225 108 L221 123 L208 134 L190 129 L180 121 Z"
          fill="#665346"
        />
        <path
          d="M185 99 L198 91 L207 101 L200 113 L179 113 Z"
          fill="#A08062"
          opacity=".65"
        />
        <path
          d="M200 113 L221 108 L225 121 L208 134 L190 129 Z"
          fill="#302923"
        />
        <path
          d="M207 101 L215 96 L225 108 L221 113 L212 111 Z"
          fill="#92745D"
        />
        <path
          d="M183 117 L193 114 L200 121 L190 129"
          fill="none"
          stroke="#D6AD86"
          strokeWidth="1"
          opacity=".55"
        />

        {/* Nearby smaller rock */}
        <path
          d="M203 100 L210 91 L220 94 L224 103 L215 111 L207 108 Z"
          fill="#806650"
        />
        <path d="M210 91 L220 94 L215 101 Z" fill="#B18B69" opacity=".5" />
      </g>

      {/* DISTANT ASTEROID CLUSTER — UPPER CENTRE */}
      <g opacity=".2">
        <path
          d="M451 65 L458 51 L474 45 L489 53 L496 68 L488 82 L469 86 L455 77 Z"
          fill="#665346"
        />
        <path
          d="M458 51 L474 45 L481 58 L468 66 L451 65 Z"
          fill="#A08062"
          opacity=".65"
        />
        <path
          d="M468 66 L481 58 L496 68 L488 82 L469 86 L455 77 Z"
          fill="#302923"
        />
        <path d="M481 58 L489 53 L499 61 L496 68 L488 72 Z" fill="#92745D" />
        <path
          d="M465 72 L475 68 L482 75"
          stroke="#D6AD86"
          strokeWidth="1"
          opacity=".5"
          fill="none"
        />

        {/* Detached fragment */}
        <path
          d="M480 53 L489 47 L499 52 L501 62 L492 66 L485 61 Z"
          fill="#806650"
        />
      </g>

      {/* DISTANT ASTEROID CLUSTER — RIGHT */}
      <g opacity=".2">
        <path
          d="M686 367 L694 352 L710 346 L725 354 L734 369 L728 386 L714 396 L696 389 L685 379 Z"
          fill="#665346"
        />
        <path
          d="M694 352 L710 346 L717 359 L703 371 L686 367 Z"
          fill="#A08062"
          opacity=".6"
        />
        <path
          d="M703 371 L717 359 L734 369 L728 386 L714 396 L696 389 Z"
          fill="#302923"
        />
        <path d="M717 359 L725 354 L734 369 L727 375 Z" fill="#92745D" />
        <path
          d="M696 379 L706 375 L714 383"
          fill="none"
          stroke="#D6AD86"
          strokeWidth="1"
          opacity=".5"
        />

        {/* Smaller orbiting fragment */}
        <path
          d="M713 357 L722 350 L733 357 L734 368 L723 371 L717 365 Z"
          fill="#806650"
        />
      </g>

      {/* DISTANT ASTEROID CLUSTER — LOWER LEFT */}
      <g opacity=".18">
        <path
          d="M269 650 L278 634 L295 629 L310 637 L318 652 L310 668 L292 676 L276 666 Z"
          fill="#665346"
        />
        <path
          d="M278 634 L295 629 L302 642 L287 651 L269 650 Z"
          fill="#A08062"
          opacity=".6"
        />
        <path
          d="M287 651 L302 642 L318 652 L310 668 L292 676 L276 666 Z"
          fill="#302923"
        />
        <path d="M302 642 L310 637 L318 652 L310 656 Z" fill="#92745D" />
        <path
          d="M279 660 L290 655 L298 663"
          fill="none"
          stroke="#D6AD86"
          strokeWidth="1"
          opacity=".4"
        />
      </g>

      {/* FINE SPACE DUST */}
      <g fill="#D6AD86">
        <circle cx="45" cy="160" r="1" opacity=".35" />
        <circle cx="175" cy="350" r="1.2" opacity=".25" />
        <circle cx="300" cy="260" r=".8" opacity=".4" />
        <circle cx="430" cy="105" r="1" opacity=".3" />
        <circle cx="510" cy="495" r="1.2" opacity=".25" />
        <circle cx="680" cy="570" r=".9" opacity=".35" />
        <circle cx="95" cy="635" r="1" opacity=".3" />
        <circle cx="-70" cy="85" r="1.1" opacity=".3" />
        <circle cx="345" cy="40" r=".8" opacity=".35" />
        <circle cx="590" cy="650" r="1" opacity=".25" />

        {/* Additional distant dust */}
        <circle cx="125" cy="75" r=".7" opacity=".25" />
        <circle cx="265" cy="145" r=".8" opacity=".3" />
        <circle cx="375" cy="185" r=".7" opacity=".25" />
        <circle cx="550" cy="175" r=".9" opacity=".28" />
        <circle cx="645" cy="285" r=".7" opacity=".3" />
        <circle cx="315" cy="390" r=".8" opacity=".25" />
        <circle cx="455" cy="620" r=".7" opacity=".3" />
        <circle cx="155" cy="465" r=".9" opacity=".22" />
        <circle cx="725" cy="475" r=".8" opacity=".25" />
        <circle cx="25" cy="550" r=".7" opacity=".3" />
      </g>

      {/* VERY FAINT DISTANT LIGHT GLINTS */}
      <g fill="#F0D2B2">
        <circle cx="185" cy="115" r="2" opacity=".22" />
        <circle cx="465" cy="65" r="1.8" opacity=".2" />
        <circle cx="690" cy="370" r="2" opacity=".18" />

        <circle cx="290" cy="642" r="1.5" opacity=".16" />
        <circle cx="710" cy="355" r="1.2" opacity=".16" />
      </g>

      {/* SUBTLE DISTANT STARBURSTS */}
      <g stroke="#D6AD86" strokeWidth=".7" strokeLinecap="round" opacity=".2">
        <path d="M120 310 L120 316 M117 313 L123 313" />
        <path d="M395 75 L395 81 M392 78 L398 78" />
        <path d="M605 445 L605 451 M602 448 L608 448" />
        <path d="M255 590 L255 595 M252.5 592.5 L257.5 592.5" />
      </g>

      {/* SPACECRAFT — SHARED FLIGHT TRACKER */}
      <g
        transform={
          reduceMotion
            ? "translate(610 560)"
            : `translate(${flight.x} ${flight.y}) rotate(${flight.angle})`
        }
      >
        <g
          transform={
            reduceMotion
              ? "rotate(-40) scale(0.85 0.88)"
              : "rotate(104) scale(0.85 0.88)"
          }
          opacity={1 - hyperdriveProgress * 0.97}
        >
          {/* HYPERDRIVE — ENGINE SURGE AND WARP STREAKS */}
          <g opacity={hyperdriveOpacity} pointerEvents="none">
            {/* Expanding engine energy */}
            <ellipse
              cx="0"
              cy="91"
              rx={20 + hyperdriveIntensity * 38}
              ry={35 + hyperdriveIntensity * 58}
              fill="#D6AD86"
              opacity={0.12 + hyperdriveIntensity * 0.3}
              filter="url(#resume-engine-blur)"
            />

            {/* Bright central exhaust beam */}
            <path
              d="M0 78 L0 285"
              stroke="#FFF0D8"
              strokeWidth={1.5 + hyperdriveIntensity * 5}
              strokeLinecap="round"
              opacity={0.2 + hyperdriveIntensity * 0.8}
            />

            {/* Main warp trails */}
            <g fill="none" stroke="#F0D2B2" strokeLinecap="round">
              <path
                d="M-20 88 L-35 225"
                strokeWidth={1.5 + hyperdriveIntensity * 1.5}
                opacity={0.2 + hyperdriveIntensity * 0.75}
              />
              <path
                d="M20 88 L35 225"
                strokeWidth={1.5 + hyperdriveIntensity * 1.5}
                opacity={0.2 + hyperdriveIntensity * 0.75}
              />
              <path
                d="M-36 80 L-70 205"
                strokeWidth="1.2"
                opacity={hyperdriveIntensity * 0.8}
              />
              <path
                d="M36 80 L70 205"
                strokeWidth="1.2"
                opacity={hyperdriveIntensity * 0.8}
              />
              <path
                d="M-9 100 L-18 285"
                strokeWidth="1"
                opacity={hyperdriveIntensity * 0.8}
              />
              <path
                d="M9 100 L18 285"
                strokeWidth="1"
                opacity={hyperdriveIntensity * 0.8}
              />
            </g>

            {/* Fine copper energy trails */}
            <g
              fill="none"
              stroke="#B57E4E"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity={hyperdriveIntensity * 0.75}
            >
              <path d="M-47 94 L-82 235" />
              <path d="M47 94 L82 235" />
              <path d="M-26 113 L-48 280" />
              <path d="M26 113 L48 280" />
              <path d="M-5 120 L-10 300" />
              <path d="M5 120 L10 300" />
            </g>

            {/* Energy particles */}
            <g fill="#FFF0D8">
              <circle
                cx="-25"
                cy="120"
                r="1.5"
                opacity={hyperdriveIntensity * 0.9}
              />
              <circle
                cx="25"
                cy="145"
                r="1.5"
                opacity={hyperdriveIntensity * 0.9}
              />
              <circle
                cx="-43"
                cy="170"
                r="1.2"
                opacity={hyperdriveIntensity * 0.8}
              />
              <circle
                cx="43"
                cy="190"
                r="1.2"
                opacity={hyperdriveIntensity * 0.8}
              />
              <circle cx="0" cy="210" r="2" opacity={hyperdriveIntensity} />
              <circle
                cx="-12"
                cy="255"
                r="1.4"
                opacity={hyperdriveIntensity * 0.8}
              />
              <circle
                cx="15"
                cy="275"
                r="1.4"
                opacity={hyperdriveIntensity * 0.8}
              />
            </g>
          </g>

          {/* ENGINE ATMOSPHERE */}
          <motion.ellipse
            cx="0"
            cy="72"
            rx="30"
            ry="48"
            fill="url(#resume-engine-core)"
            filter="url(#resume-engine-blur)"
            animate={
              reduceMotion
                ? undefined
                : { opacity: [0.55, 0.9, 0.55], scale: [0.92, 1.12, 0.92] }
            }
            transition={
              reduceMotion
                ? undefined
                : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
            }
          />

          {/* TWIN ENGINE EXHAUSTS */}
          <g>
            <motion.path
              d="M-23 43 L-25 88 Q-25 99 -19 90 L-17 43 Z"
              fill="url(#resume-engine-flame)"
              style={{
                transformBox: "fill-box",
                transformOrigin: "center top",
              }}
              animate={
                reduceMotion
                  ? undefined
                  : { opacity: [0.65, 1, 0.7], scaleY: [0.85, 1.15, 0.85] }
              }
              transition={{
                duration: 0.7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.path
              d="M17 43 L19 90 Q19 99 25 88 L23 43 Z"
              fill="url(#resume-engine-flame)"
              style={{
                transformBox: "fill-box",
                transformOrigin: "center top",
              }}
              animate={
                reduceMotion
                  ? undefined
                  : { opacity: [0.8, 0.6, 1], scaleY: [1.1, 0.85, 1.1] }
              }
              transition={{
                duration: 0.9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </g>

          {/* REAR ENGINE PODS */}
          <g>
            {/* LEFT ENGINE HOUSING */}
            <path
              d="
      M-26 19
      L-34 26
      L-33 47
      L-26 53
      L-15 47
      L-15 29
      Z
    "
              fill="url(#resume-ship-dark)"
              stroke="#B58A66"
              strokeOpacity=".8"
              strokeWidth="1.2"
            />

            {/* RIGHT ENGINE HOUSING */}
            <path
              d="
      M26 19
      L34 26
      L33 47
      L26 53
      L15 47
      L15 29
      Z
    "
              fill="url(#resume-ship-dark)"
              stroke="#B58A66"
              strokeOpacity=".8"
              strokeWidth="1.2"
            />

            {/* ENGINE CASING HIGHLIGHTS */}
            <path
              d="M-32 28 L-26 23 L-19 29 L-20 42 L-27 47 L-32 42 Z"
              fill="#A78968"
              fillOpacity=".2"
            />
            <path
              d="M32 28 L26 23 L19 29 L20 42 L27 47 L32 42 Z"
              fill="#A78968"
              fillOpacity=".2"
            />

            {/* COOLING RIBS */}
            <g stroke="#D6AD86" strokeOpacity=".55" strokeWidth="1">
              <path d="M-31 30 L-31 43 M-26 28 L-26 45" />
              <path d="M31 30 L31 43 M26 28 L26 45" />
            </g>

            {/* MOUNTING BRACKETS */}
            <g
              fill="none"
              stroke="#D6AD86"
              strokeWidth="1.2"
              strokeOpacity=".6"
            >
              <path d="M-30 23 L-24 20 L-19 27" />
              <path d="M30 23 L24 20 L19 27" />
            </g>

            {/* EXHAUST COLLARS */}
            <path
              d="M-34 44 L-14 44 L-13 55 L-33 55 Z"
              fill="#211D19"
              stroke="#B58A66"
              strokeWidth="1"
            />
            <path
              d="M14 44 L34 44 L33 55 L13 55 Z"
              fill="#211D19"
              stroke="#B58A66"
              strokeWidth="1"
            />

            {/* ENGINE NOZZLES */}
            <ellipse cx="-23" cy="50" rx="7" ry="5" fill="#FFF0D8" />
            <ellipse cx="23" cy="50" rx="7" ry="5" fill="#FFF0D8" />
            <ellipse cx="-23" cy="50" rx="3.5" ry="2.5" fill="#FFFFFF" />
            <ellipse cx="23" cy="50" rx="3.5" ry="2.5" fill="#FFFFFF" />
          </g>

          {/* MAIN FUSELAGE SHADOW */}
          <path
            d="
        M0 -91
        L-16 -70
        L-25 -46
        L-30 -14
        L-28 20
        L-21 43
        L-11 54
        L11 54
        L21 43
        L28 20
        L30 -14
        L25 -46
        L16 -70
        Z
      "
            fill="#171512"
            stroke="#D6AD86"
            strokeOpacity=".4"
            strokeWidth="1.5"
          />

          {/* LEFT FORWARD MANDIBLE */}
          <path
            d="
    M-13 -55
    L-24 -69
    L-45 -98
    L-54 -103
    L-52 -77
    L-42 -46
    L-30 -24
    L-17 -13
    L-12 -28
    Z
  "
            fill="url(#resume-ship-wing)"
            stroke="#D6AD86"
            strokeOpacity=".7"
            strokeWidth="1.2"
          />

          {/* RIGHT FORWARD MANDIBLE */}
          <path
            d="
    M13 -55
    L24 -69
    L45 -98
    L54 -103
    L52 -77
    L42 -46
    L30 -24
    L17 -13
    L12 -28
    Z
  "
            fill="url(#resume-ship-wing)"
            stroke="#D6AD86"
            strokeOpacity=".7"
            strokeWidth="1.2"
          />

          {/* MANDIBLE ARMOUR */}
          <path
            d="M-24 -69 L-45 -98 L-52 -77 L-42 -64 L-30 -53 Z"
            fill="#C1A080"
            fillOpacity=".3"
          />
          <path
            d="M24 -69 L45 -98 L52 -77 L42 -64 L30 -53 Z"
            fill="#C1A080"
            fillOpacity=".3"
          />

          {/* SLIM FORWARD-FACING BLASTERS — BEHIND WINGS */}
          <g
            fill="none"
            stroke="#D6AD86"
            strokeWidth="1.1"
            strokeLinecap="round"
          >
            <path d="M-45 17 L-45 -10" />
            <path d="M45 17 L45 -10" />
          </g>

          <g fill="#F0D2B2">
            <circle cx="-45" cy="-10" r="1.2" />
            <circle cx="45" cy="-10" r="1.2" />
          </g>

          {/* REAR STABILIZER WINGS — LEFT */}
          <path
            d="
    M-27 -8
    L-38 -3
    L-49 7
    L-53 15
    L-53 24
    L-40 24
    L-30 13
    L-23 1
    Z
  "
            fill="url(#resume-ship-wing)"
            stroke="#D6AD86"
            strokeOpacity=".8"
            strokeWidth="1.3"
          />

          {/* REAR STABILIZER WINGS — RIGHT */}
          <path
            d="
    M27 -8
    L38 -3
    L49 7
    L53 15
    L53 24
    L40 24
    L30 13
    L23 1
    Z
  "
            fill="url(#resume-ship-wing)"
            stroke="#D6AD86"
            strokeOpacity=".8"
            strokeWidth="1.3"
          />

          {/* WING ARMOUR */}
          <path
            d="M-36 0 L-49 10 L-50 21 L-41 21 L-29 9 Z"
            fill="#C1A080"
            fillOpacity=".3"
          />
          <path
            d="M36 0 L49 10 L50 21 L41 21 L29 9 Z"
            fill="#C1A080"
            fillOpacity=".3"
          />

          {/* WING STRUCTURAL LINES */}
          <g fill="none" stroke="#E2C5A5" strokeWidth="1" strokeOpacity=".6">
            <path d="M-33 3 L-46 17" />
            <path d="M33 3 L46 17" />
          </g>

          {/* WING ROOT REINFORCEMENT */}
          <g fill="none" stroke="#B58A66" strokeWidth="1.8" strokeOpacity=".8">
            <path d="M-30 -4 L-24 4 L-30 12" />
            <path d="M30 -4 L24 4 L30 12" />
          </g>

          {/* MANDIBLE PANEL LINES */}
          <g fill="none" stroke="#E2C5A5" strokeWidth="1" strokeOpacity=".55">
            <path d="M-24 -62 L-43 -86 L-49 -91" />
            <path d="M24 -62 L43 -86 L49 -91" />
          </g>

          {/* FORWARD BLASTERS — RECESSED BARRELS */}
          <g
            fill="#29231D"
            stroke="#D6AD86"
            strokeWidth=".85"
            strokeOpacity=".8"
          >
            {/* LEFT */}
            <path d="M-15 -59 L-15 -84 L-13 -87 L-11 -84 L-11 -59 Z" />

            {/* RIGHT */}
            <path d="M15 -59 L15 -84 L13 -87 L11 -84 L11 -59 Z" />
          </g>

          {/* BLASTER MUZZLES */}
          <g fill="#F0D2B2">
            <rect x="-14" y="-87" width="2" height="2" rx=".4" />
            <rect x="12" y="-87" width="2" height="2" rx=".4" />
          </g>

          {/* CENTRAL ARMOUR HULL */}
          <path
            d="
        M0 -85
        L19 -60
        L23 -29
        L20 10
        L13 39
        L0 52
        L-13 39
        L-20 10
        L-23 -29
        L-19 -60
        Z
      "
            fill="url(#resume-ship-armor)"
            stroke="#E4C4A2"
            strokeOpacity=".8"
            strokeWidth="1.4"
          />

          {/* UPPER ARMOUR */}
          <path
            d="
    M0 -85
    L18 -60
    L10 -47
    L-10 -47
    L-18 -60
    Z
  "
            fill="#D4B18D"
            fillOpacity=".38"
          />

          {/* CENTRAL ARMOUR PLATE */}
          <path
            d="
    M-17 -35
    L17 -35
    L19 5
    L0 24
    L-19 5
    Z
  "
            fill="url(#resume-ship-dark)"
            stroke="#B58A66"
            strokeOpacity=".55"
            strokeWidth="1"
          />

          {/* COCKPIT */}
          <g transform="translate(0 -29)">
            <path
              d="
    M-13 -19
    L-8 -28
    L8 -28
    L13 -19
    L11 11
    L0 20
    L-11 11
    Z
  "
              fill="#4C3B2D"
              stroke="#D6AD86"
              strokeWidth="1.2"
            />

            {/* Canopy */}
            <path
              d="M-9 -19 L-6 -25 L6 -25 L9 -19 L8 8 L0 15 L-8 8 Z"
              fill="url(#resume-ship-glass)"
              stroke="#B9A18A"
              strokeOpacity=".85"
            />

            {/* Reflection */}
            <path
              d="M-6 -20 L-3 -24 L2 -24 L-2 -7 L-7 1 Z"
              fill="#D8E5E4"
              fillOpacity=".25"
            />

            {/* Divider */}
            <path
              d="M0 -24 L0 13"
              stroke="#D6AD86"
              strokeOpacity=".4"
              strokeWidth=".8"
            />

            {/* Lower frame */}
            <path
              d="M-10 10 L0 18 L10 10"
              fill="none"
              stroke="#D6AD86"
              strokeWidth="1.7"
              strokeOpacity=".7"
            />
          </g>

          {/* LEFT HULL PLATING */}
          <path
            d="M-21 -24 L-36 -14 L-35 13 L-25 25 L-15 8 Z"
            fill="#77604B"
            stroke="#C29A75"
            strokeOpacity=".65"
          />
          <path
            d="M-34 -8 L-24 -13 L-19 -1 L-31 8 Z"
            fill="#D0AD88"
            fillOpacity=".3"
          />

          {/* RIGHT HULL PLATING */}
          <path
            d="M21 -24 L36 -14 L35 13 L25 25 L15 8 Z"
            fill="#66513F"
            stroke="#C29A75"
            strokeOpacity=".65"
          />
          <path
            d="M34 -8 L24 -13 L19 -1 L31 8 Z"
            fill="#D0AD88"
            fillOpacity=".3"
          />

          {/* ARMOUR REINFORCEMENT */}
          <g fill="none" stroke="#D6AD86" strokeWidth="1" strokeOpacity=".5">
            <path d="M-20 -27 L-14 -21 L-17 -12" />
            <path d="M20 -27 L14 -21 L17 -12" />
            <path d="M-32 17 L-25 22 L-21 17" />
            <path d="M32 17 L25 22 L21 17" />
          </g>

          {/* ACCESS PANELS */}
          <g
            fill="#201C18"
            stroke="#B58A66"
            strokeWidth=".8"
            strokeOpacity=".7"
          >
            <path d="M-15 2 L-10 -2 L-8 8 L-13 12 Z" />
            <path d="M15 2 L10 -2 L8 8 L13 12 Z" />
          </g>

          {/* FASTENERS */}
          <g fill="#E2C5A5" fillOpacity=".65">
            <circle cx="-32" cy="-19" r="1" />
            <circle cx="-29" cy="-13" r="1" />
            <circle cx="32" cy="-19" r="1" />
            <circle cx="29" cy="-13" r="1" />
            <circle cx="-12" cy="33" r="1" />
            <circle cx="12" cy="33" r="1" />
          </g>

          {/* ARMOUR SEAMS */}
          <g fill="none" stroke="#E2C5A5" strokeWidth=".8" strokeOpacity=".55">
            <path d="M-14 -52 L-7 -38 L-10 -20" />
            <path d="M14 -52 L7 -38 L10 -20" />
            <path d="M-23 13 L-14 27 L-11 40" />
            <path d="M23 13 L14 27 L11 40" />
            <path d="M-40 -48 L-34 -34 L-29 -19" />
            <path d="M40 -48 L34 -34 L29 -19" />
          </g>

          {/* MECHANICAL SPINE */}
          <path
            d="M0 -35 L0 39"
            stroke="#E5C6A4"
            strokeWidth="1.7"
            strokeOpacity=".55"
          />
          <path
            d="M-4 -13 L4 -13 M-4 0 L4 0 M-4 14 L4 14"
            stroke="#211C18"
            strokeWidth="2.5"
          />

          {/* REAR SERVICE DECK */}
          <path
            d="M-13 32 L-9 43 L0 49 L9 43 L13 32 L7 26 L-7 26 Z"
            fill="#42362B"
            stroke="#B58A66"
            strokeOpacity=".7"
          />

          {/* COOLING VENTS */}
          <g stroke="#D6AD86" strokeWidth="1.2" strokeOpacity=".65">
            <path d="M-9 32 L-7 40 M-5 30 L-3 42" />
            <path d="M9 32 L7 40 M5 30 L3 42" />
          </g>

          {/* HULL MARKINGS */}
          <g fill="#D6AD86">
            <rect x="-34" y="12" width="4" height="2" rx="1" />
            <rect x="30" y="12" width="4" height="2" rx="1" />
            <rect x="-6" y="-54" width="4" height="2" rx="1" />
            <rect x="2" y="-54" width="4" height="2" rx="1" />
          </g>

          {/* NAVIGATION LIGHTS */}
          <motion.circle
            cx="-52"
            cy="-72"
            r="2"
            fill="#E6A16C"
            animate={reduceMotion ? undefined : { opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.circle
            cx="52"
            cy="-72"
            r="2"
            fill="#E6A16C"
            animate={reduceMotion ? undefined : { opacity: [1, 0.35, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />

          {/* SMALL HULL LIGHTS */}
          <circle cx="-15" cy="20" r="1.4" fill="#F0D2B2" />
          <circle cx="15" cy="20" r="1.4" fill="#F0D2B2" />

          {/* HYPERDRIVE — FINAL FLASH */}
          <g opacity={hyperdriveFlash} pointerEvents="none">
            {/* Wide atmospheric burst */}
            <circle
              cx="0"
              cy="0"
              r={35 + hyperdriveFlash * 55}
              fill="#FFF0D8"
              opacity="0.28"
              filter="url(#resume-engine-blur)"
            />

            {/* Intense white core */}
            <circle
              cx="0"
              cy="0"
              r={12 + hyperdriveFlash * 18}
              fill="#FFF0D8"
              opacity="0.85"
            />

            {/* Sharp radial flare */}
            <g
              stroke="#FFF0D8"
              strokeLinecap="round"
              fill="none"
              opacity={hyperdriveFlash * 0.9}
            >
              <path d="M-65 0 H65" strokeWidth="2" />
              <path d="M0 -65 V65" strokeWidth="2" />
              <path d="M-38 -38 L38 38" strokeWidth="1.5" />
              <path d="M38 -38 L-38 38" strokeWidth="1.5" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
