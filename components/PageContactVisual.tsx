"use client";

import { motion, useReducedMotion } from "framer-motion";

interface PageContactVisualProps {
  className?: string;
  shouldReduceMotion?: boolean;
}

const stars = [
  [78, 115, 1.1],
  [188, 80, 1],
  [320, 105, 1.2],
  [450, 75, 1],
  [638, 100, 1.2],
  [680, 285, 1],
  [615, 390, 1.1],
  [495, 440, 0.9],
  [350, 590, 1.1],
  [180, 650, 1],
  [65, 420, 1.2],
  [285, 330, 0.8],
  [575, 550, 1],
  [95, 270, 0.8],
] as const;

export default function PageContactVisual({
  className = "",
  shouldReduceMotion = false,
}: PageContactVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion || prefersReducedMotion === true;

  console.log("Contact visual motion state:", {
    shouldReduceMotion,
    prefersReducedMotion,
    reduceMotion,
  });

  return (
    <svg
      viewBox="0 0 720 720"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="A distant glowing sun receiving a warm beam of light from a beacon."
    >
      <defs>
        {/* Ambient atmosphere */}
        <radialGradient id="contact-ambient">
          <stop offset="0%" stopColor="#B57E4E" stopOpacity=".16" />
          <stop offset="55%" stopColor="#B57E4E" stopOpacity=".045" />
          <stop offset="100%" stopColor="#B57E4E" stopOpacity="0" />
        </radialGradient>

        {/* Solar body */}
        <radialGradient id="contact-sun" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#F2D5B4" />
          <stop offset="24%" stopColor="#D8A477" />
          <stop offset="58%" stopColor="#B57E4E" />
          <stop offset="82%" stopColor="#795039" />
          <stop offset="100%" stopColor="#392820" />
        </radialGradient>

        <radialGradient id="contact-sun-glow">
          <stop offset="0%" stopColor="#D69A65" stopOpacity=".28" />
          <stop offset="45%" stopColor="#B57E4E" stopOpacity=".12" />
          <stop offset="100%" stopColor="#B57E4E" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="contact-sun-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F1D1AA" stopOpacity=".9" />
          <stop offset="50%" stopColor="#D0A078" stopOpacity=".3" />
          <stop offset="100%" stopColor="#B57E4E" stopOpacity="0" />
        </linearGradient>

        {/* Directional beam */}
        <linearGradient
          id="contact-beam"
          x1="68"
          y1="482"
          x2="470"
          y2="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#E2BC96" stopOpacity=".015" />
          <stop offset="45%" stopColor="#D0A078" stopOpacity=".09" />
          <stop offset="100%" stopColor="#F0D2B2" stopOpacity=".025" />
        </linearGradient>

        <linearGradient
          id="contact-beam-core"
          x1="68"
          y1="482"
          x2="470"
          y2="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#E2BC96" stopOpacity=".04" />
          <stop offset="60%" stopColor="#E2BC96" stopOpacity=".3" />
          <stop offset="100%" stopColor="#F0D2B2" stopOpacity=".04" />
        </linearGradient>

        {/* Beacon materials */}
        <linearGradient id="contact-metal" x1="130" y1="530" x2="190" y2="620">
          <stop offset="0%" stopColor="#D6AD86" />
          <stop offset="45%" stopColor="#755039" />
          <stop offset="100%" stopColor="#30231D" />
        </linearGradient>

        <linearGradient
          id="contact-beacon-glass"
          x1="140"
          y1="500"
          x2="185"
          y2="530"
        >
          <stop offset="0%" stopColor="#F0D2B2" />
          <stop offset="45%" stopColor="#C18B5E" />
          <stop offset="100%" stopColor="#754B30" />
        </linearGradient>

        {/* Light filters */}
        <filter
          id="contact-soft-glow"
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="5" />
        </filter>

        <filter
          id="contact-wide-glow"
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="17" />
        </filter>

        <filter
          id="contact-beam-glow"
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="9" />
        </filter>

        <clipPath id="contact-sun-clip">
          <circle cx="535" cy="190" r="78" />
        </clipPath>

        <radialGradient id="contact-sun-backing">
          <stop offset="0%" stopColor="#B57E4E" stopOpacity=".9" />
          <stop offset="55%" stopColor="#B57E4E" stopOpacity=".72" />
          <stop offset="82%" stopColor="#D49A68" stopOpacity=".38" />
          <stop offset="100%" stopColor="#D49A68" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 1. BACKGROUND ATMOSPHERE */}
      <ellipse
        cx="365"
        cy="300"
        rx="290"
        ry="270"
        fill="url(#contact-ambient)"
        opacity=".55"
      />

      {/* Solar atmosphere */}
      <circle
        cx="510"
        cy="155"
        r="135"
        fill="url(#contact-sun-glow)"
        opacity=".45"
      />

      <circle
        cx="510"
        cy="155"
        r="125"
        fill="url(#contact-sun-glow)"
        opacity=".5"
      />

      {/* 2. DISTANT ORBITAL CURVES */}

      <path
        d="M45 405 C175 275 355 155 610 115"
        stroke="#B57E4E"
        strokeWidth=".65"
        strokeDasharray="2 12"
        opacity=".075"
      />

      <path
        d="M75 625 C240 510 445 385 675 330"
        stroke="#B57E4E"
        strokeWidth=".65"
        opacity=".055"
      />

      <path
        d="M185 670 C330 580 495 500 650 470"
        stroke="#B57E4E"
        strokeWidth=".55"
        strokeDasharray="1 13"
        opacity=".045"
      />

      {/* 3. BACKGROUND STARS */}

      {stars.map(([cx, cy, r], index) => (
        <motion.circle
          key={index}
          cx={cx}
          cy={cy}
          r={r * 0.8}
          fill="#D6AD86"
          initial={false}
          animate={
            reduceMotion
              ? { opacity: 0.3 }
              : {
                  opacity: [0.12, index % 3 === 0 ? 0.42 : 0.3, 0.12],
                }
          }
          transition={{
            duration: 4 + (index % 4) * 1.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.22,
          }}
        />
      ))}

      {/* Saptarishi — Seven Sages constellation */}
      <g>
        {/* Fine constellation connections */}
        <path
          d="
            M135 205
            L170 180
            L207 190
            L211 226
            L175 237
            L135 205
            M207 190
            L245 171
            L278 148
            "
          fill="none"
          stroke="#D6AD86"
          strokeWidth=".8"
          strokeDasharray="2 3"
          opacity=".22"
        />

        {/* Seven stars */}
        {[
          [135, 205, 2.1],
          [170, 180, 1.8],
          [207, 190, 2.2],
          [211, 226, 1.7],
          [175, 237, 1.9],
          [245, 171, 2],
          [278, 148, 2.3],
        ].map(([cx, cy, r], index) => (
          <g key={`saptarishi-${index}`}>
            {/* Soft star glow */}
            <circle cx={cx} cy={cy} r={r * 3.5} fill="#D6AD86" opacity=".07" />

            {/* Star point */}
            <motion.circle
              cx={cx}
              cy={cy}
              r={r}
              fill="#F0D2B2"
              initial={false}
              animate={
                reduceMotion ? { opacity: 0.75 } : { opacity: [0.5, 1, 0.5] }
              }
              transition={{
                duration: 3.5 + index * 0.65,
                delay: index * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </g>
        ))}
      </g>

      {/* Orion — The Hunter (Base Silhouette) */}
      <g transform="translate(-109 40)">
        {/* Body connections */}
        <path
          d="
            M590 345
            L555 370
            L580 420
            L550 490

            M590 345
            L635 370
            L630 425
            L665 490

            M555 370
            L635 370

            M580 420
            L605 425
            L630 430
            "
          fill="none"
          stroke="#D6AD86"
          strokeWidth=".85"
          strokeDasharray="2 3"
          opacity=".25"
        />

        {/* Orion's Arms — Hunter Pose */}
        <g>
          {/* Left arm — reaching towards the bow grip */}
          <path
            d="
      M555 370
      L535 340
      L477 365
    "
            fill="none"
            stroke="#D6AD86"
            strokeWidth=".85"
            strokeDasharray="2 3"
            opacity=".25"
          />

          {/* Right arm — extended outward */}
          <path
            d="
      M635 370
      L660 345
      L680 325
    "
            fill="none"
            stroke="#D6AD86"
            strokeWidth=".85"
            strokeDasharray="2 3"
            opacity=".25"
          />

          {/* Bow — curved arc */}
          <path
            d="
      M510 300
      C470 325 465 380 490 420
      C500 435 510 440 520 438
    "
            fill="none"
            stroke="#D6AD86"
            strokeWidth="1"
            strokeDasharray="2 3"
            opacity=".3"
          />

          {/* Left hand gripping the bow */}
          <circle cx="477" cy="365" r="2.5" fill="#F0D2B2" />

          {/* Right hand */}
          <circle cx="680" cy="325" r="2.1" fill="#F0D2B2" />
        </g>

        {/* Stars */}
        {[
          [590, 345, 2.2], // Head
          [555, 370, 2.8], // Left shoulder
          [635, 370, 2.1], // Right shoulder
          [580, 420, 1.9], // Belt left
          [605, 425, 2.2], // Belt centre
          [630, 430, 1.9], // Belt right
          [550, 490, 2.0], // Left foot
          [665, 490, 2.5], // Right foot

          [510, 300, 2.1], // Bow — top tip
          [520, 438, 2.1], // Bow — bottom tip
          [535, 340, 1.9], // Bow — leftmost curve
        ].map(([cx, cy, r], index) => (
          <g key={`orion-${index}`}>
            <circle cx={cx} cy={cy} r={r * 3.5} fill="#D6AD86" opacity=".07" />

            <motion.circle
              cx={cx}
              cy={cy}
              r={r}
              fill="#F0D2B2"
              initial={false}
              animate={
                reduceMotion ? { opacity: 0.8 } : { opacity: [0.5, 1, 0.5] }
              }
              transition={{
                duration: 3.8 + index * 0.55,
                delay: index * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </g>
        ))}
      </g>

      {/* Distant light particles */}

      <circle cx="245" cy="190" r="1" fill="#D6AD86" opacity=".2" />
      <circle cx="390" cy="105" r=".8" fill="#D6AD86" opacity=".18" />
      <circle cx="570" cy="345" r=".9" fill="#D6AD86" opacity=".2" />

      {/* 4. MAIN DIRECTIONAL BEAM */}
      <path
        d="
            M66.2 481.6
            L495.7 136.8
            L524.3 173.2
            L69.8 486.4
            Z
        "
        fill="url(#contact-beam)"
        opacity=".72"
      />

      {/* 5. BEAM ATMOSPHERIC GLOW */}
      {/* Soft atmospheric glow surrounding the cone */}
      <motion.path
        d="
          M66.2 481.6
          L499.3 140.6
          L520.7 169.4
          L69.8 486.4
          Z
        "
        fill="#D0A078"
        filter="url(#contact-beam-glow)"
        animate={
          reduceMotion ? { opacity: 0.045 } : { opacity: [0.025, 0.075, 0.025] }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {/* 6. BEAM CENTRE CHANNEL */}
      {/* Fine illuminated centre channel */}
      <motion.path
        d="M68 484 L510 155"
        fill="none"
        stroke="url(#contact-beam-core)"
        strokeWidth="1.6"
        strokeLinecap="round"
        animate={
          reduceMotion
            ? { opacity: 0.35 }
            : { opacity: [0.2, 0.65, 0.2], strokeWidth: [1.2, 2, 1.2] }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Data particles — three independent streams */}
      {[
        // Middle stream — unchanged direction and path
        {
          delay: 0,
          duration: 5.2,
          radius: 1.7,
          color: "#FFF0DC",
          opacity: 0.9,
          lane: "middle",
          reverse: false,
        },
        {
          delay: 1.5,
          duration: 5.5,
          radius: 2,
          color: "#D6AD86",
          opacity: 0.85,
          lane: "middle",
          reverse: false,
        },
        {
          delay: 2.9,
          duration: 5.8,
          radius: 1.8,
          color: "#FFF0DC",
          opacity: 0.95,
          lane: "middle",
          reverse: false,
        },
        {
          delay: 4.3,
          duration: 5.4,
          radius: 1.6,
          color: "#C18B5E",
          opacity: 0.85,
          lane: "middle",
          reverse: false,
        },

        // Upper outer stream — beacon to sun
        {
          delay: 0.6,
          duration: 5.8,
          radius: 1.4,
          color: "#65432F",
          opacity: 0.75,
          lane: "upper",
          reverse: false,
        },
        {
          delay: 2.1,
          duration: 6.2,
          radius: 1.8,
          color: "#F0D2B2",
          opacity: 0.9,
          lane: "upper",
          reverse: false,
        },
        {
          delay: 3.8,
          duration: 5.6,
          radius: 1.3,
          color: "#493022",
          opacity: 0.8,
          lane: "upper",
          reverse: false,
        },
        {
          delay: 5.4,
          duration: 6.4,
          radius: 1.6,
          color: "#D6AD86",
          opacity: 0.85,
          lane: "upper",
          reverse: false,
        },

        // Lower outer stream — sun to beacon
        {
          delay: 0.2,
          duration: 6.1,
          radius: 1.5,
          color: "#795238",
          opacity: 0.75,
          lane: "lower",
          reverse: true,
        },
        {
          delay: 1.8,
          duration: 5.7,
          radius: 1.2,
          color: "#FFF0DC",
          opacity: 0.9,
          lane: "lower",
          reverse: true,
        },
        {
          delay: 3.4,
          duration: 6.3,
          radius: 1.7,
          color: "#3E291F",
          opacity: 0.8,
          lane: "lower",
          reverse: true,
        },
        {
          delay: 5.1,
          duration: 5.5,
          radius: 1.4,
          color: "#C18B5E",
          opacity: 0.85,
          lane: "lower",
          reverse: true,
        },
      ].map((particle, index) => {
        const paths = {
          middle: {
            x: [68, 289, 510],
            y: [484, 319.5, 155],
          },
          upper: {
            x: [66.2, 280.95, 495.7],
            y: [481.6, 309.2, 136.8],
          },
          lower: {
            x: [524.3, 297.05, 69.8],
            y: [173.2, 329.8, 486.4],
          },
        };

        const path = paths[particle.lane as keyof typeof paths];

        return (
          <motion.circle
            key={`data-particle-${index}`}
            cx="0"
            cy="0"
            r={particle.radius}
            fill={particle.color}
            animate={{
              x: path.x,
              y: path.y,
              opacity: [0, particle.opacity, 0],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        );
      })}

      {/* Laser streaks — aligned with the beam direction */}
      {[
        {
          delay: 0.4,
          duration: 3.8,
          color: "#F5D5B5",
          width: 1.5,
          opacity: 0.8,
        },
        {
          delay: 2.1,
          duration: 4.5,
          color: "#B57E4E",
          width: 2,
          opacity: 0.65,
        },
        {
          delay: 3.7,
          duration: 3.5,
          color: "#FFF0DC",
          width: 1.2,
          opacity: 0.9,
        },
        {
          delay: 5.3,
          duration: 4.2,
          color: "#D6AD86",
          width: 1.6,
          opacity: 0.7,
        },
      ].map((laser, index) => (
        <motion.g
          key={`laser-streak-${index}`}
          animate={{
            x: [68, 289, 510],
            y: [484, 319.5, 155],
            opacity: [0, laser.opacity, 0],
          }}
          transition={{
            duration: laser.duration,
            delay: laser.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Soft laser glow */}
          <path
            d="M-8.02 5.98 L8.02 -5.98"
            fill="none"
            stroke={laser.color}
            strokeWidth={laser.width * 4}
            strokeLinecap="round"
            opacity=".2"
            filter="url(#contact-beam-glow)"
          />

          {/* Sharp laser core */}
          <path
            d="M-8.02 5.98 L8.02 -5.98"
            fill="none"
            stroke={laser.color}
            strokeWidth={laser.width}
            strokeLinecap="round"
          />
        </motion.g>
      ))}

      {/* 8. SOFT SOLAR BACKING */}
      <g transform="translate(-25 -35)">
        <circle cx="535" cy="190" r="81" fill="url(#contact-sun-backing)" />
      </g>

      {/* 9. DISTANT SUN — VOLUMETRIC SOLAR PLASMA */}
      <g transform="translate(-25 -35)">
        {/* ------------------------------------------------ */}
        {/* 1. WIDE SOLAR ATMOSPHERE */}
        {/* ------------------------------------------------ */}

        <motion.circle
          cx="535"
          cy="190"
          r="148"
          fill="url(#contact-sun-atmosphere)"
          animate={
            reduceMotion
              ? { opacity: 0.9 }
              : { opacity: [0.7, 1, 0.7], scale: [0.97, 1.035, 0.97] }
          }
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "535px 190px" }}
        />

        {/* Inner atmospheric glow */}
        <motion.circle
          cx="535"
          cy="190"
          r="116"
          fill="url(#contact-sun-inner-glow)"
          animate={reduceMotion ? undefined : { opacity: [0.65, 1, 0.65] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <g clipPath="url(#contact-sun-clip)">
          {/* Flowing solar plasma field */}
          <motion.g
            animate={
              reduceMotion
                ? undefined
                : { x: [0, -2, 1, 0], y: [0, 1.5, -1, 0] }
            }
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Dense fine solar granulation */}
            {Array.from({ length: 1100 }, (_, i) => {
              const random = (n: number) => {
                const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
                return value - Math.floor(value);
              };

              const angle = random(i + 201) * Math.PI * 2;
              const distance = Math.sqrt(random(i + 301)) * 76;

              const x = 535 + Math.cos(angle) * distance;
              const y = 190 + Math.sin(angle) * distance;

              const size = 0.3 + random(i + 401) * 1.05;
              const opacity = 0.28 + random(i + 501) * 0.62;
              const bright = random(i + 601) > 0.76;

              return (
                <circle
                  key={`solar-granule-${i}`}
                  cx={x}
                  cy={y}
                  r={size}
                  fill={bright ? "#FFF0D2" : "#E2B17A"}
                  opacity={opacity}
                />
              );
            })}
          </motion.g>

          {/* Soft surface illumination */}
          <motion.circle
            cx="535"
            cy="190"
            r="78"
            fill="url(#contact-sun-inner-glow)"
            animate={
              reduceMotion
                ? { opacity: 0.8 }
                : { opacity: [0.5, 0.85, 0.6, 0.5] }
            }
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </g>

        {/* ------------------------------------------------ */}
        {/* 4. CORONA — 240 FINE RADIAL RAYS */}
        {/* ------------------------------------------------ */}

        <g>
          {Array.from({ length: 240 }, (_, i) => {
            const random = (n: number) => {
              const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
              return value - Math.floor(value);
            };

            const angle = (i / 240) * Math.PI * 2;

            const wave = Math.sin(i * 7.13) * 0.5 + 0.5;
            const variation = Math.sin(i * 2.37) * 0.5 + 0.5;

            const inner = 79;
            const outer = 88 + wave * 18 + variation * 8;

            const isFlare = random(i * 17 + 91) > 0.925;

            const flareLength = isFlare ? 12 + random(i * 23 + 4) * 19 : 0;

            const end = outer + flareLength;

            const x1 = 535 + Math.cos(angle) * inner;
            const y1 = 190 + Math.sin(angle) * inner;

            const x2 = 535 + Math.cos(angle) * end;
            const y2 = 190 + Math.sin(angle) * end;

            const opacity = 0.12 + wave * 0.2;
            const strokeWidth = 0.45 + wave * 0.55;

            return (
              <motion.path
                key={`solar-corona-ray-${i}`}
                d={`M${x1} ${y1} L${x2} ${y2}`}
                fill="none"
                stroke={isFlare ? "#E9B77E" : "#C99463"}
                strokeWidth={strokeWidth + (isFlare ? 0.7 : 0)}
                strokeLinecap="round"
                initial={false}
                animate={
                  reduceMotion
                    ? { opacity: opacity + (isFlare ? 0.15 : 0) }
                    : isFlare
                      ? { opacity: [opacity * 0.45, 0.75, opacity * 0.45] }
                      : { opacity: [opacity * 0.75, opacity, opacity * 0.75] }
                }
                transition={{
                  duration: isFlare
                    ? 5 + random(i + 1201) * 7
                    : 7 + random(i + 1301) * 9,
                  delay: random(i + 1401) * 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </g>

        {/* ------------------------------------------------ */}
        {/* 5. SELECTED BRIGHT CORONA FLARES */}
        {/* ------------------------------------------------ */}

        {[
          { angle: -2.25, length: 29, delay: 0 },
          { angle: -0.35, length: 23, delay: 1.8 },
          { angle: 0.9, length: 33, delay: 3.2 },
          { angle: 2.55, length: 25, delay: 2.2 },
          { angle: 4.3, length: 31, delay: 4.1 },
        ].map((flare, i) => {
          const x1 = 535 + Math.cos(flare.angle) * 78;
          const y1 = 190 + Math.sin(flare.angle) * 78;

          const x2 = 535 + Math.cos(flare.angle) * (78 + flare.length);
          const y2 = 190 + Math.sin(flare.angle) * (78 + flare.length);

          return (
            <motion.g
              key={`solar-active-flare-${i}`}
              animate={
                reduceMotion
                  ? { opacity: 0.4 }
                  : { opacity: [0.12, 0.85, 0.12] }
              }
              transition={{
                duration: 6 + i * 1.5,
                delay: flare.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Diffuse flare glow */}
              <path
                d={`M${x1} ${y1} L${x2} ${y2}`}
                stroke="#E7B47C"
                strokeWidth="5"
                strokeLinecap="round"
                opacity=".3"
                filter="url(#contact-sun-ray-blur)"
              />

              {/* Fine flare core */}
              <path
                d={`M${x1} ${y1} L${x2} ${y2}`}
                stroke="#F5D2A5"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* Glowing flare tip */}
              <circle
                cx={x2}
                cy={y2}
                r="2"
                fill="#F5D2A5"
                filter="url(#contact-sun-particle-blur)"
              />
            </motion.g>
          );
        })}
      </g>

      {/* 10. CIRCULAR ORBITAL SIGNAL BEACON */}
      <g transform="translate(-90 -30)">
        {/* Ground shadow */}
        <ellipse
          cx="158"
          cy="623"
          rx="76"
          ry="10"
          fill="#000000"
          opacity=".4"
        />

        {/* Foundation middle ring */}
        <ellipse
          cx="158"
          cy="608"
          rx="61"
          ry="11"
          fill="#493226"
          stroke="#A97852"
          strokeWidth="1"
        />

        <ellipse
          cx="158"
          cy="606"
          rx="53"
          ry="8"
          fill="#241B17"
          stroke="#D0A078"
          strokeWidth=".7"
          opacity=".8"
        />

        {/* Foundation illuminated markings */}
        <path
          d="M108 608 C128 616 188 616 208 608"
          stroke="#E2BC96"
          strokeWidth=".8"
          opacity=".4"
          fill="none"
        />

        {[112, 204].map((x) => (
          <circle key={x} cx={x} cy="611" r="2" fill="#E2BC96" opacity=".8" />
        ))}

        {/* Main cylindrical tower */}
        <path
          d="M116 601
            C119 587 124 566 127 548
            L130 532
            C131 522 135 514 140 510
            H176
            C181 514 185 522 186 532
            L189 548
            C192 566 197 587 200 601
            C187 611 129 611 116 601 Z"
          fill="url(#contact-metal)"
          stroke="#A97852"
          strokeWidth="1.2"
        />

        {/* Curved structural bands */}
        <path
          d="M121 570 C137 578 179 578 195 570"
          stroke="#D0A078"
          strokeWidth="1.2"
          opacity=".55"
          fill="none"
        />

        <path
          d="M118 592 C136 600 180 600 198 592"
          stroke="#17110E"
          strokeWidth="2"
          opacity=".65"
          fill="none"
        />

        <path
          d="M120 595 C139 603 177 603 196 595"
          stroke="#D0A078"
          strokeWidth=".7"
          opacity=".5"
          fill="none"
        />

        {/* Circular inset control panel */}
        <ellipse
          cx="158"
          cy="576"
          rx="20"
          ry="7"
          fill="#211914"
          stroke="#8F6242"
          strokeWidth=".8"
        />

        <ellipse
          cx="158"
          cy="575"
          rx="14"
          ry="4"
          fill="#493226"
          stroke="#D0A078"
          strokeWidth=".6"
          opacity=".8"
        />

        <circle cx="158" cy="575" r="2" fill="#E2BC96" />

        {/* Small curved vents */}
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M${145 + i * 9} 586 q4 2 8 0`}
            stroke="#D0A078"
            strokeWidth="1"
            opacity=".5"
            fill="none"
          />
        ))}

        {/* Upper circular shoulder */}
        <ellipse
          cx="158"
          cy="546"
          rx="43"
          ry="12"
          fill="#493226"
          stroke="#B57E4E"
          strokeWidth="1"
        />

        <ellipse
          cx="158"
          cy="543"
          rx="36"
          ry="8"
          fill="#241B17"
          stroke="#D0A078"
          strokeWidth=".8"
        />

        {/* Main optical chamber housing */}
        <path
          d="M119 518
            C119 495 135 480 158 480
            C181 480 197 495 197 518
            L193 535
            C190 547 178 552 158 552
            C138 552 126 547 123 535 Z"
          fill="#30231D"
          stroke="#B57E4E"
          strokeWidth="1.2"
        />

        {/* Outer optical ring */}
        <circle
          cx="158"
          cy="514"
          r="34"
          fill="#17110E"
          stroke="#D0A078"
          strokeWidth="1.3"
        />

        <circle
          cx="158"
          cy="514"
          r="30"
          fill="#493226"
          stroke="#8F6242"
          strokeWidth="1"
        />

        {/* Outer optical scanning ring */}
        <motion.g
          style={{ transformOrigin: "158px 514px" }}
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{
            duration: 36,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <circle
            cx="158"
            cy="514"
            r="26"
            fill="none"
            stroke="#E2BC96"
            strokeWidth=".8"
            strokeDasharray="1 4"
            opacity=".65"
          />

          {/* Four optical calibration markers */}
          {[0, 90, 180, 270].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 158 514)`}>
              <path
                d="M158 486 V491"
                stroke="#FFF0DC"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Moving optical indicator */}
          <circle
            cx="158"
            cy="488"
            r="2"
            fill="#FFF0DC"
            filter="url(#contact-soft-glow)"
          />
        </motion.g>

        {/* Inner optical glass */}
        <circle
          cx="158"
          cy="514"
          r="21"
          fill="url(#contact-beacon-glass)"
          stroke="#E2BC96"
          strokeWidth="1"
        />

        {/* Glass depth */}
        <circle cx="158" cy="514" r="16" fill="#754B30" opacity=".55" />
        <circle cx="158" cy="514" r="11" fill="#D6AD86" opacity=".5" />

        {/* Glass reflections */}
        <path
          d="M144 504 A18 18 0 0 1 151 498"
          stroke="#FFF0DC"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity=".65"
          fill="none"
        />

        <path
          d="M170 523 A15 15 0 0 1 164 529"
          stroke="#FFF0DC"
          strokeWidth="1"
          strokeLinecap="round"
          opacity=".4"
          fill="none"
        />

        {/* Inner optical focusing mechanism */}
        <motion.circle
          cx="158"
          cy="514"
          r="15"
          fill="none"
          stroke="#F0D2B2"
          strokeWidth=".7"
          strokeDasharray="12 5 2 5"
          opacity=".7"
          style={{ transformOrigin: "158px 514px" }}
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Focusing crosshair */}
        <g stroke="#FFF0DC" strokeWidth=".6" opacity=".35">
          <path d="M158 501 V506 M158 522 V527" />
          <path d="M145 514 H150 M166 514 H171" />
        </g>

        {/* Central emitter atmosphere */}
        <motion.circle
          cx="158"
          cy="514"
          r="17"
          fill="#E2BC96"
          filter="url(#contact-wide-glow)"
          initial={{ opacity: 0.18, scale: 0.92 }}
          animate={
            reduceMotion
              ? { opacity: 0.35, scale: 1 }
              : { opacity: [0.18, 0.55, 0.18], scale: [0.92, 1.08, 0.92] }
          }
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "158px 514px" }}
        />

        {/* Emitter core */}
        <motion.circle
          cx="158"
          cy="514"
          r="6"
          fill="#F0D2B2"
          initial={{ opacity: 0.75 }}
          animate={reduceMotion ? undefined : { opacity: [0.75, 1, 0.75] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <circle cx="158" cy="514" r="2.5" fill="#FFFFFF" />

        {/* Emitter pulse */}
        <motion.circle
          cx="158"
          cy="514"
          r="9"
          fill="none"
          stroke="#FFF0DC"
          strokeWidth=".8"
          initial={{ opacity: 0.5, scale: 0.8 }}
          animate={
            reduceMotion
              ? { opacity: 0.15, scale: 1 }
              : { opacity: [0.5, 0, 0.5], scale: [0.8, 1.8, 0.8] }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeOut",
          }}
          style={{ transformOrigin: "158px 514px" }}
        />

        {/* Circular optical chamber fasteners */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * Math.PI) / 6;
          const x = 158 + Math.cos(angle) * 30;
          const y = 514 + Math.sin(angle) * 30;

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="1.4"
              fill="#E2BC96"
              opacity=".85"
            />
          );
        })}

        {/* Domed crown */}
        <path
          d="M127 485
            C127 466 140 455 158 455
            C176 455 189 466 189 485
            C181 491 135 491 127 485 Z"
          fill="#30231D"
          stroke="#B57E4E"
          strokeWidth="1.1"
        />

        <path
          d="M135 475 C143 461 173 461 181 475"
          stroke="#D6AD86"
          strokeWidth="1"
          opacity=".55"
          fill="none"
        />

        {/* Crown circular rim */}
        <ellipse
          cx="158"
          cy="485"
          rx="31"
          ry="7"
          fill="#493226"
          stroke="#D0A078"
          strokeWidth=".9"
        />

        <ellipse
          cx="158"
          cy="484"
          rx="23"
          ry="4"
          fill="#211814"
          stroke="#8F6242"
          strokeWidth=".7"
        />

        {/* Antenna mount */}
        <ellipse
          cx="158"
          cy="466"
          rx="11"
          ry="4"
          fill="#493226"
          stroke="#D0A078"
          strokeWidth=".8"
        />

        {/* Antenna */}
        <path d="M158 466 V447" stroke="#D6AD86" strokeWidth="1.5" />

        <circle cx="158" cy="445" r="3" fill="#E2BC96" />

        {/* Antenna signal pulse */}
        <motion.circle
          cx="158"
          cy="445"
          r="5"
          fill="none"
          stroke="#D0A078"
          strokeWidth=".8"
          initial={{ opacity: 0.5, scale: 0.8 }}
          animate={
            reduceMotion
              ? { opacity: 0.15, scale: 1 }
              : { opacity: [0.5, 0, 0.5], scale: [0.8, 2.2, 0.8] }
          }
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeOut",
          }}
          style={{ transformOrigin: "158px 445px" }}
        />

        {/* Rounded side communication modules */}
        <rect
          x="108"
          y="524"
          width="17"
          height="29"
          rx="8.5"
          fill="#241B17"
          stroke="#A97852"
          strokeWidth=".9"
        />

        <rect
          x="191"
          y="524"
          width="17"
          height="29"
          rx="8.5"
          fill="#241B17"
          stroke="#A97852"
          strokeWidth=".9"
        />

        {/* Module glass */}
        <rect
          x="113"
          y="530"
          width="7"
          height="15"
          rx="3.5"
          fill="#754B30"
          stroke="#D0A078"
          strokeWidth=".6"
        />

        <rect
          x="196"
          y="530"
          width="7"
          height="15"
          rx="3.5"
          fill="#754B30"
          stroke="#D0A078"
          strokeWidth=".6"
        />

        {/* Module indicators */}
        <motion.circle
          cx="116.5"
          cy="537"
          r="2"
          fill="#F0D2B2"
          animate={reduceMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <motion.circle
          cx="199.5"
          cy="537"
          r="2"
          fill="#F0D2B2"
          animate={reduceMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        />
      </g>
    </svg>
  );
}
