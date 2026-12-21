"use client";

import { useReducedMotion } from "framer-motion";

interface PageSolarVisualProps {
  shouldReduceMotion?: boolean;
}

const stars = [
  [54, 92, 1.2],
  [118, 48, 1.5],
  [188, 112, 1],
  [430, 62, 1.4],
  [510, 130, 1],
  [548, 245, 1.5],
  [480, 430, 1.2],
  [380, 520, 1],
  [205, 488, 1.4],
  [80, 380, 1],
  [150, 260, 1.2],
  [520, 510, 1],
  [330, 42, 1],
  [30, 220, 1],
  [270, 550, 1.2],
];

export default function PageSolarVisual({
  shouldReduceMotion = false,
}: PageSolarVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion || prefersReducedMotion;

  return (
    <div className="relative aspect-square w-full">
      {/* Atmospheric glow */}
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(181,126,78,0.10)_0%,rgba(181,126,78,0.035)_42%,transparent_72%)] blur-3xl"
      />

      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="relative h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="lensCore">
            <stop offset="0%" stopColor="#000000" />
            <stop offset="72%" stopColor="#010101" />
            <stop offset="100%" stopColor="#030303" />
          </radialGradient>

          <linearGradient id="lensLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6F432A" stopOpacity="0.08" />
            <stop offset="38%" stopColor="#B57E4E" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#F0C49A" stopOpacity="1" />
            <stop offset="75%" stopColor="#B57E4E" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#6F432A" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="lensDim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B57E4E" stopOpacity="0" />
            <stop offset="50%" stopColor="#B57E4E" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#B57E4E" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id="accretionFlow"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#8C5634" stopOpacity="0.12">
              {!reduceMotion && (
                <animate
                  attributeName="stop-opacity"
                  values="0.12;0.3;0.12"
                  dur="7s"
                  repeatCount="indefinite"
                />
              )}
            </stop>
            <stop offset="45%" stopColor="#B57E4E" stopOpacity="0.65">
              {!reduceMotion && (
                <animate
                  attributeName="stop-color"
                  values="#B57E4E;#E5B68C;#B57E4E"
                  dur="7s"
                  repeatCount="indefinite"
                />
              )}
            </stop>
            <stop offset="65%" stopColor="#F0C49A" stopOpacity="0.85">
              {!reduceMotion && (
                <animate
                  attributeName="stop-opacity"
                  values="0.65;0.9;0.65"
                  dur="5s"
                  repeatCount="indefinite"
                />
              )}
            </stop>
            <stop offset="100%" stopColor="#8C5634" stopOpacity="0.12" />
          </linearGradient>

          <linearGradient
            id="accretionBody"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#75452D" stopOpacity="0.35" />
            <stop offset="24%" stopColor="#A96840" stopOpacity="0.8" />
            <stop offset="48%" stopColor="#D49A69" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#A96840" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#75452D" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient
            id="innerHeat"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#B57E4E" stopOpacity="0.05" />
            <stop offset="35%" stopColor="#D99F70" stopOpacity="0.55" />
            <stop offset="53%" stopColor="#F4D0AA" stopOpacity="0.8" />
            <stop offset="75%" stopColor="#D99F70" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#B57E4E" stopOpacity="0.05" />
          </linearGradient>

          <filter id="lensBlur">
            <feGaussianBlur stdDeviation="7" />
          </filter>

          <filter id="lensSoftGlow">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>

          <clipPath id="lensBounds">
            <circle cx="300" cy="300" r="278" />
          </clipPath>
        </defs>

        <g clipPath="url(#lensBounds)">
          {/* Distant stars */}
          {stars.map(([x, y, r], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill="#D9B99A"
              opacity={i % 3 === 0 ? 0.65 : 0.3}
            />
          ))}

          {/* ==========================================
              BLACK HOLE — ACCRETION DISK
          ========================================== */}

          {/* Soft ambient light behind the disk */}
          <ellipse
            cx="300"
            cy="310"
            rx="235"
            ry="78"
            transform="rotate(-12 300 310)"
            fill="none"
            stroke="#B57E4E"
            strokeWidth="28"
            opacity="0.09"
            filter="url(#lensBlur)"
          />

          {/* REAR DISK — light passing behind the event horizon */}
          <ellipse
            cx="300"
            cy="310"
            rx="220"
            ry="58"
            transform="rotate(-12 300 310)"
            fill="none"
            stroke="#A66B40"
            strokeWidth="12"
            opacity="0.2"
            filter="url(#lensBlur)"
          />

          <ellipse
            cx="300"
            cy="310"
            rx="220"
            ry="58"
            transform="rotate(-12 300 310)"
            fill="none"
            stroke="url(#lensLight)"
            strokeWidth="2.2"
            opacity="0.9"
          />

          <ellipse
            cx="300"
            cy="310"
            rx="207"
            ry="48"
            transform="rotate(-12 300 310)"
            fill="none"
            stroke="#E4B68D"
            strokeWidth="0.8"
            opacity="0.35"
          />

          {/* REAR DISK LIGHT — travels right to left behind the event horizon */}
          <g
            transform="rotate(-12 300 310)"
            fill="none"
            strokeLinecap="round"
            pointerEvents="none"
          >
            <path
              d="M 80 310 C 80 278, 178 252, 300 252 C 422 252, 520 278, 520 310"
              pathLength="1000"
              stroke="#E5A873"
              strokeWidth="10"
              opacity="0.2"
              strokeDasharray="70 930"
              filter="url(#lensBlur)"
            >
              {!reduceMotion && (
                <animate
                  attributeName="stroke-dashoffset"
                  from="70"
                  to="1070"
                  begin="0s"
                  dur="9s"
                  repeatCount="indefinite"
                />
              )}
            </path>
            <path
              d="M 80 310 C 80 278, 178 252, 300 252 C 422 252, 520 278, 520 310"
              pathLength="1000"
              stroke="#F0C49A"
              strokeWidth="1.8"
              opacity="0.72"
              strokeDasharray="45 955"
            >
              {!reduceMotion && (
                <animate
                  attributeName="stroke-dashoffset"
                  from="70"
                  to="1070"
                  begin="0s"
                  dur="9s"
                  repeatCount="indefinite"
                />
              )}
            </path>

          </g>

          {/* EVENT HORIZON — deep gravitational shadow */}
          <circle
            cx="300"
            cy="300"
            r="100"
            fill="#000000"
            opacity="0.6"
            filter="url(#lensBlur)"
          />

          {/* Faint gravitational light around the event horizon */}
          <circle
            cx="300"
            cy="300"
            r="89"
            fill="none"
            stroke="#B57E4E"
            strokeWidth="7"
            opacity="0.1"
            filter="url(#lensSoftGlow)"
          />

          <ellipse
            cx="300"
            cy="300"
            rx="96"
            ry="76"
            transform="rotate(-12 300 300)"
            fill="none"
            stroke="url(#lensDim)"
            strokeWidth="8"
            opacity="0.14"
            filter="url(#lensSoftGlow)"
          />

          <circle cx="300" cy="300" r="83" fill="url(#lensCore)" />

          <circle
            cx="300"
            cy="300"
            r="84"
            fill="none"
            stroke="#B57E4E"
            strokeWidth="1"
            opacity="0.08"
          />

          {/* Subtle lensed light at the upper edge of the horizon */}
          <g
            fill="none"
            stroke="url(#lensDim)"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.28"
            filter="url(#lensSoftGlow)"
          >
            <path d="M 218 257 C 227 234, 245 218, 270 214" />
            <path d="M 330 214 C 355 218, 373 234, 382 257" />
          </g>

          {/* FRONT DISK — curves across the lower half */}
          <g transform="rotate(-12 300 310)">
            <path
              d="M 80 315 C 145 382, 455 370, 520 315"
              fill="none"
              stroke="#A66B40"
              strokeWidth="22"
              strokeLinecap="round"
              opacity="0.22"
              filter="url(#lensBlur)"
            />

            <path
              d="M 80 315 C 145 382, 455 370, 520 315"
              fill="none"
              stroke="url(#accretionBody)"
              strokeWidth="7"
              strokeLinecap="round"
              opacity="0.72"
            />

            {/* Static, irregular glints add subtle variation to the disk */}
            <g
              fill="none"
              stroke="#F4D0AA"
              strokeLinecap="round"
            >
              <path
                d="M 130 340 C 141 348, 153 353, 166 356"
                strokeWidth="1.1"
                opacity="0.26"
              />
              <path
                d="M 224 358 C 238 361, 251 362, 264 362"
                strokeWidth="0.9"
                opacity="0.18"
              />
              <path
                d="M 365 359 C 379 356, 393 352, 406 347"
                strokeWidth="1.2"
                opacity="0.24"
              />
              <path
                d="M 455 344 C 466 338, 476 331, 485 323"
                strokeWidth="1"
                opacity="0.16"
              />
            </g>

            <path
              d="M 80 315 C 145 382, 455 370, 520 315"
              fill="none"
              stroke="url(#accretionFlow)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* TRAVELLING ACCRETION LIGHT */}
            <g fill="none" strokeLinecap="round" pointerEvents="none">
              {/* Soft glow behind the moving highlight */}
              <path
                d="M 80 315 C 145 382, 455 370, 520 315"
                pathLength="1000"
                stroke="#E5A873"
                strokeWidth="12"
                opacity="0.32"
                strokeDasharray="70 930"
                filter="url(#lensBlur)"
              >
                {!reduceMotion && (
                  <animate
                    attributeName="stroke-dashoffset"
                    from="1000"
                    to="0"
                    begin="0s"
                    dur="9s"
                    repeatCount="indefinite"
                  />
                )}
              </path>

              {/* Brighter travelling highlight */}
              <path
                d="M 80 315 C 145 382, 455 370, 520 315"
                pathLength="1000"
                stroke="#F0C49A"
                strokeWidth="2.2"
                opacity="0.9"
                strokeDasharray="45 955"
              >
                {!reduceMotion && (
                  <animate
                    attributeName="stroke-dashoffset"
                    from="1000"
                    to="0"
                    begin="0s"
                    dur="9s"
                    repeatCount="indefinite"
                  />
                )}
              </path>
            </g>

            {/* Fine illuminated edge */}
            <path
              d="M 105 327 C 175 375, 425 368, 495 327"
              fill="none"
              stroke="#F0C49A"
              strokeWidth="0.7"
              opacity="0.38"
            />

            {/* INNER HEAT — subtle light along the upper edge of the disk */}
            <path
              d="M 80 308 C 145 375, 455 363, 520 308"
              fill="none"
              stroke="url(#innerHeat)"
              strokeWidth="1.15"
              strokeLinecap="round"
              opacity="0.65"
              filter="url(#lensSoftGlow)"
            />
          </g>

          {/* A few distant light points */}
          <circle cx="118" cy="168" r="2" fill="#D9A77C" opacity="0.8" />
          <circle cx="478" cy="428" r="1.8" fill="#D9A77C" opacity="0.7" />
          <circle cx="450" cy="146" r="1.4" fill="#D9A77C" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}
