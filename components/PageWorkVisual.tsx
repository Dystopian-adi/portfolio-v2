"use client";

import {
  motion,
  animate,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "framer-motion";

import { useEffect } from "react";

interface PageWorkVisualProps {
  className?: string;
  shouldReduceMotion?: boolean;
}

const stars = [
  [82, 116, 1.2],
  [155, 82, 1],
  [246, 130, 1.4],
  [365, 72, 1],
  [478, 104, 1.2],
  [610, 92, 1],
  [665, 240, 1.1],
  [585, 340, 1],
  [650, 475, 1.3],
  [535, 580, 1],
  [420, 640, 1.1],
  [290, 620, 1],
  [155, 535, 1.2],
  [75, 420, 1],
  [110, 300, 1.1],
  [320, 230, 0.8],
  [500, 220, 0.8],
  [360, 510, 0.8],
] as const;

export default function PageWorkVisual({
  className = "",
  shouldReduceMotion = false,
}: PageWorkVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion || prefersReducedMotion === true;
  const moonProgress = useMotionValue(0);
  const satelliteProgress = useMotionValue(0);

  useEffect(() => {
    if (reduceMotion) return;

    const moonAnimation = animate(moonProgress, 1, {
      duration: 90,
      repeat: Infinity,
      ease: "linear",
    });

    const satelliteAnimation = animate(satelliteProgress, 1, {
      duration: 180,
      repeat: Infinity,
      ease: "linear",
    });

    return () => {
      moonAnimation.stop();
      satelliteAnimation.stop();
    };
  }, [reduceMotion, moonProgress, satelliteProgress]);

  // Satellite follows the existing outer orbital ellipse.
  const satelliteOrbitRotation = (12 * Math.PI) / 180;

  // Satellite's original position in the planetary system.
  const satelliteStartX = 647;
  const satelliteStartY = 287;

  const satelliteOrbitDx = satelliteStartX - 355;
  const satelliteOrbitDy = satelliteStartY - 350;

  const satelliteOrbitAngle = Math.atan2(
    (-satelliteOrbitDx * Math.sin(satelliteOrbitRotation) +
      satelliteOrbitDy * Math.cos(satelliteOrbitRotation)) /
      245,
    (satelliteOrbitDx * Math.cos(satelliteOrbitRotation) +
      satelliteOrbitDy * Math.sin(satelliteOrbitRotation)) /
      315,
  );

  const getSatelliteOrbitPoint = (angle: number) => ({
    x:
      355 +
      315 * Math.cos(angle) * Math.cos(satelliteOrbitRotation) -
      245 * Math.sin(angle) * Math.sin(satelliteOrbitRotation),
    y:
      350 +
      315 * Math.cos(angle) * Math.sin(satelliteOrbitRotation) +
      245 * Math.sin(angle) * Math.cos(satelliteOrbitRotation),
  });

  const satelliteOrbitStart = getSatelliteOrbitPoint(satelliteOrbitAngle);

  // Moon follows the existing 125px orbital path.
  // Offsets are relative to its original position.
  const moonOrbitRadius = Math.hypot(105.6, 66.4);
  const moonOrbitStartAngle = Math.atan2(-66.4, 105.6);

  const moonX = useTransform(moonProgress, (progress) => {
    const angle = moonOrbitStartAngle + progress * Math.PI * 2;
    return moonOrbitRadius * Math.cos(angle) - 105.6;
  });

  const moonY = useTransform(moonProgress, (progress) => {
    const angle = moonOrbitStartAngle + progress * Math.PI * 2;
    return moonOrbitRadius * Math.sin(angle) + 66.4;
  });

  const satelliteX = useTransform(satelliteProgress, (progress) => {
    const point = getSatelliteOrbitPoint(
      satelliteOrbitAngle + progress * Math.PI * 2,
    );
    return point.x - satelliteOrbitStart.x;
  });

  const satelliteY = useTransform(satelliteProgress, (progress) => {
    const point = getSatelliteOrbitPoint(
      satelliteOrbitAngle + progress * Math.PI * 2,
    );
    return point.y - satelliteOrbitStart.y;
  });

  // Independent orbital progress for the three small moons.
  const innerMoonProgress = useMotionValue(0);
  const middleMoonProgress = useMotionValue(0);
  const outerMoonProgress = useMotionValue(0);

  useEffect(() => {
    if (reduceMotion) return;

    const inner = animate(innerMoonProgress, 1, {
      duration: 32,
      repeat: Infinity,
      ease: "linear",
    });

    const middle = animate(middleMoonProgress, 1, {
      duration: 48,
      repeat: Infinity,
      ease: "linear",
    });

    const outer = animate(outerMoonProgress, 1, {
      duration: 68,
      repeat: Infinity,
      ease: "linear",
    });

    return () => {
      inner.stop();
      middle.stop();
      outer.stop();
    };
  }, [reduceMotion, innerMoonProgress, middleMoonProgress, outerMoonProgress]);

  // Orbital inclinations.
  const innerMoonTilt = 72 * (Math.PI / 180);
  const middleMoonTilt = 48 * (Math.PI / 180);
  const outerMoonTilt = -65 * (Math.PI / 180);

  // Project each orbit into an elliptical path.
  // Positive depth means the moon is in front of the planet.
  const getMoonPosition = (
    progress: number,
    radius: number,
    inclination: number,
    startAngle: number,
  ) => {
    const angle = progress * Math.PI * 2 + startAngle;

    return {
      x: radius * Math.cos(angle),
      y: radius * Math.sin(angle) * Math.cos(inclination),
      depth: Math.sin(angle) * Math.sin(inclination),
    };
  };

  const innerMoonScale = useTransform(innerMoonProgress, (p) => {
    const depth = getMoonPosition(p, 39, innerMoonTilt, 0).depth;
    return 0.8 + ((depth + 1) / 2) * 0.4;
  });

  const middleMoonScale = useTransform(middleMoonProgress, (p) => {
    const depth = getMoonPosition(p, 47, middleMoonTilt, -Math.PI / 2).depth;
    return 0.8 + ((depth + 1) / 2) * 0.4;
  });

  const outerMoonScale = useTransform(outerMoonProgress, (p) => {
    const depth = getMoonPosition(p, 55, outerMoonTilt, 0).depth;
    return 0.8 + ((depth + 1) / 2) * 0.4;
  });

  // Inner moon: radius 39, starting on the right.
  const innerMoonX = useTransform(
    innerMoonProgress,
    (p) => getMoonPosition(p, 39, innerMoonTilt, 0).x,
  );
  const innerMoonY = useTransform(
    innerMoonProgress,
    (p) => getMoonPosition(p, 39, innerMoonTilt, 0).y,
  );
  const innerMoonBackOpacity = useTransform(innerMoonProgress, (p) =>
    getMoonPosition(p, 39, innerMoonTilt, 0).depth < 0 ? 1 : 0,
  );
  const innerMoonFrontOpacity = useTransform(innerMoonProgress, (p) =>
    getMoonPosition(p, 39, innerMoonTilt, 0).depth >= 0 ? 1 : 0,
  );

  // Middle moon: radius 47, starting above the planet.
  const middleMoonX = useTransform(
    middleMoonProgress,
    (p) => getMoonPosition(p, 47, middleMoonTilt, -Math.PI / 2).x,
  );
  const middleMoonY = useTransform(
    middleMoonProgress,
    (p) => getMoonPosition(p, 47, middleMoonTilt, -Math.PI / 2).y,
  );
  const middleMoonBackOpacity = useTransform(middleMoonProgress, (p) =>
    getMoonPosition(p, 47, middleMoonTilt, -Math.PI / 2).depth < 0 ? 1 : 0,
  );
  const middleMoonFrontOpacity = useTransform(middleMoonProgress, (p) =>
    getMoonPosition(p, 47, middleMoonTilt, -Math.PI / 2).depth >= 0 ? 1 : 0,
  );

  // Outer moon: radius 55, starting on the right.
  const outerMoonX = useTransform(
    outerMoonProgress,
    (p) => getMoonPosition(p, 55, outerMoonTilt, 0).x,
  );
  const outerMoonY = useTransform(
    outerMoonProgress,
    (p) => getMoonPosition(p, 55, outerMoonTilt, 0).y,
  );
  const outerMoonBackOpacity = useTransform(outerMoonProgress, (p) =>
    getMoonPosition(p, 55, outerMoonTilt, 0).depth < 0 ? 1 : 0,
  );
  const outerMoonFrontOpacity = useTransform(outerMoonProgress, (p) =>
    getMoonPosition(p, 55, outerMoonTilt, 0).depth >= 0 ? 1 : 0,
  );

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative aspect-square w-full ${className}`}
    >
      {/* Ambient depth */}
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(181,126,78,0.11)_0%,rgba(181,126,78,0.035)_42%,transparent_72%)] blur-3xl" />

      <svg
        viewBox="0 0 720 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id="work-main-planet" cx="30%" cy="24%" r="78%">
            <stop offset="0%" stopColor="#A87950" />
            <stop offset="32%" stopColor="#62432F" />
            <stop offset="68%" stopColor="#30251F" />
            <stop offset="100%" stopColor="#111114" />
          </radialGradient>

          <radialGradient id="work-planet-light" cx="25%" cy="20%" r="75%">
            <stop offset="0%" stopColor="#D3A477" stopOpacity=".45" />
            <stop offset="55%" stopColor="#A87950" stopOpacity=".08" />
            <stop offset="100%" stopColor="#A87950" stopOpacity="0" />
          </radialGradient>

          <linearGradient
            id="work-atmosphere"
            x1="350"
            y1="260"
            x2="510"
            y2="405"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#D6AD86" stopOpacity=".32" />
            <stop offset="45%" stopColor="#B57E4E" stopOpacity=".12" />
            <stop offset="100%" stopColor="#B57E4E" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id="work-planet-rim"
            x1="365"
            y1="270"
            x2="455"
            y2="390"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#E2BC96" stopOpacity=".75" />
            <stop offset="55%" stopColor="#B57E4E" stopOpacity=".22" />
            <stop offset="100%" stopColor="#B57E4E" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="work-orbit" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B57E4E" stopOpacity="0" />
            <stop offset="35%" stopColor="#B57E4E" stopOpacity=".42" />
            <stop offset="68%" stopColor="#D0A078" stopOpacity=".2" />
            <stop offset="100%" stopColor="#B57E4E" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="work-orbit-bright" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B57E4E" stopOpacity="0" />
            <stop offset="48%" stopColor="#C18B5E" stopOpacity=".7" />
            <stop offset="100%" stopColor="#B57E4E" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="work-small-planet">
            <stop offset="0%" stopColor="#9B7657" />
            <stop offset="65%" stopColor="#594331" />
            <stop offset="100%" stopColor="#171517" />
          </radialGradient>

          <radialGradient id="work-moon">
            <stop offset="0%" stopColor="#A18A76" />
            <stop offset="100%" stopColor="#292421" />
          </radialGradient>

          <radialGradient id="work-moon-light" cx="30%" cy="30%" r="85%">
            <stop offset="0%" stopColor="#C0A58D" />
            <stop offset="60%" stopColor="#82705F" />
            <stop offset="100%" stopColor="#292421" />
          </radialGradient>

          <filter id="work-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="9" />
          </filter>

          <filter
            id="work-soft-glow"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="3" />
          </filter>

          <clipPath id="work-small-clip">
            <circle cx="205" cy="250" r="29" />
          </clipPath>

          <clipPath id="work-lower-clip">
            <circle cx="280" cy="505" r="19" />
          </clipPath>
        </defs>

        {/* Distant stars */}
        {stars.map(([x, y, r], index) => {
          const shouldTwinkle = index % 4 === 0;

          return (
            <motion.circle
              key={index}
              cx={x}
              cy={y}
              r={r}
              fill="#D5B79B"
              opacity={index % 3 === 0 ? 0.62 : 0.3}
              animate={
                reduceMotion || !shouldTwinkle
                  ? undefined
                  : {
                      opacity: [0.3, 0.75, 0.4, 0.3],
                    }
              }
              transition={{
                duration: 5 + (index % 4) * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.4,
              }}
            />
          );
        })}

        <g transform="translate(-70 -15)">
          {/* PLANETARY SYSTEM — orbital planes */}
          <g fill="none" strokeLinecap="round">
            {/* Primary system orbit */}
            <ellipse
              cx="355"
              cy="350"
              rx="292"
              ry="174"
              transform="rotate(-25 355 350)"
              stroke="url(#work-orbit)"
              strokeWidth="1.3"
              opacity=".78"
            />

            {/* Primary orbit — illuminated section */}
            <motion.ellipse
              cx="355"
              cy="350"
              rx="292"
              ry="174"
              transform="rotate(-25 355 350)"
              stroke="url(#work-orbit-bright)"
              strokeWidth="1.5"
              strokeDasharray="58 1600"
              strokeDashoffset="-190"
              opacity=".8"
              initial={false}
              animate={
                reduceMotion ? undefined : { strokeDashoffset: [-190, -1848] }
              }
              transition={{
                strokeDashoffset: {
                  duration: 120,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
            />

            {/* Secondary inclined orbit */}
            <ellipse
              cx="355"
              cy="350"
              rx="215"
              ry="270"
              transform="rotate(120 355 350)"
              stroke="#B57E4E"
              strokeWidth=".8"
              opacity=".2"
            />

            {/* Secondary orbit — distant glint */}
            <motion.ellipse
              cx="355"
              cy="350"
              rx="215"
              ry="270"
              transform="rotate(120 355 350)"
              stroke="#D0A078"
              strokeWidth="1"
              strokeDasharray="28 1500"
              strokeDashoffset="-520"
              opacity=".38"
              initial={false}
              animate={
                reduceMotion ? undefined : { strokeDashoffset: [-520, -2048] }
              }
              transition={{
                strokeDashoffset: {
                  duration: 105,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
            />

            {/* Distant outer trajectory */}
            <ellipse
              cx="355"
              cy="350"
              rx="315"
              ry="245"
              transform="rotate(12 355 350)"
              stroke="url(#work-orbit)"
              strokeWidth=".8"
              opacity=".25"
            />

            {/* Distant orbital glint */}
            <motion.ellipse
              cx="355"
              cy="350"
              rx="315"
              ry="245"
              transform="rotate(12 355 350)"
              stroke="#B57E4E"
              strokeWidth="1"
              strokeDasharray="38 1800"
              strokeDashoffset="-900"
              opacity=".32"
              initial={false}
              animate={
                reduceMotion ? undefined : { strokeDashoffset: [-900, -2738] }
              }
              transition={{
                strokeDashoffset: {
                  duration: 140,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
            />
          </g>

          {/* Moon's orbital path */}
          <path
            d="M459 265 A125 125 0 0 1 481 433"
            stroke="#B57E4E"
            strokeWidth=".9"
            strokeDasharray="3 5"
            strokeLinecap="round"
            opacity=".3"
          />

          {/* Small world — left */}
          <g transform="translate(-84 -35)">
            {/* Soft atmospheric glow */}
            <motion.circle
              cx="205"
              cy="250"
              r="38"
              fill="#B57E4E"
              filter="url(#work-glow)"
              animate={reduceMotion ? undefined : { opacity: [0.1, 0.17, 0.1] }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              opacity=".12"
            />

            {/* Tiny moon orbital paths */}
            <ellipse
              cx="205"
              cy="250"
              rx="39"
              ry={39 * Math.cos(innerMoonTilt)}
              fill="none"
              stroke="#C18B5E"
              strokeWidth=".55"
              strokeDasharray="2 5"
              opacity=".2"
            />

            <ellipse
              cx="205"
              cy="250"
              rx="47"
              ry={47 * Math.cos(middleMoonTilt)}
              fill="none"
              stroke="#C18B5E"
              strokeWidth=".5"
              strokeDasharray="1.5 6"
              opacity=".15"
            />

            <ellipse
              cx="205"
              cy="250"
              rx="55"
              ry={55 * Math.cos(outerMoonTilt)}
              fill="none"
              stroke="#C18B5E"
              strokeWidth=".5"
              strokeDasharray="2 7"
              opacity=".12"
            />

            {/* Moons passing behind the planet */}
            <motion.g
              style={{
                x: innerMoonX,
                y: innerMoonY,
                scale: innerMoonScale,
                opacity: innerMoonBackOpacity,
              }}
            >
              <circle cx="205" cy="250" r="2" fill="#D6AD86" opacity=".9" />
              <circle
                cx="205"
                cy="250"
                r="3.5"
                fill="#B57E4E"
                opacity=".12"
                filter="url(#work-soft-glow)"
              />
            </motion.g>

            <motion.g
              style={{
                x: middleMoonX,
                y: middleMoonY,
                scale: middleMoonScale,
                opacity: middleMoonBackOpacity,
              }}
            >
              <circle cx="205" cy="250" r="1.7" fill="#C69A72" opacity=".85" />
              <circle
                cx="205"
                cy="250"
                r="3"
                fill="#B57E4E"
                opacity=".12"
                filter="url(#work-soft-glow)"
              />
            </motion.g>

            <motion.g
              style={{
                x: outerMoonX,
                y: outerMoonY,
                scale: outerMoonScale,
                opacity: outerMoonBackOpacity,
              }}
            >
              <circle cx="205" cy="250" r="2.3" fill="#D0A078" opacity=".9" />
              <circle
                cx="205"
                cy="250"
                r="4"
                fill="#B57E4E"
                opacity=".1"
                filter="url(#work-soft-glow)"
              />
            </motion.g>

            {/* Planet body */}
            <circle cx="205" cy="250" r="29" fill="url(#work-small-planet)" />

            {/* Rotating geological surface */}
            <g clipPath="url(#work-small-clip)">
              <motion.g
                style={{ transformOrigin: "205px 250px" }}
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{
                  duration: 190,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {/* Existing flowing terrain bands */}
                <g opacity=".34">
                  <path
                    d="M166 239 C184 224 208 229 238 213 M166 258 C190 245 216 252 244 235 M175 278 C199 264 222 272 241 259"
                    stroke="#C69A72"
                    strokeWidth="2"
                    fill="none"
                  />

                  <path
                    d="M194 214 C210 237 208 260 195 284"
                    stroke="#171517"
                    strokeWidth="8"
                    opacity=".5"
                    fill="none"
                  />
                </g>

                {/* Organic geological formations */}
                <path
                  d="M174 243 C179 235 190 232 198 237 C204 241 202 248 194 251 C185 255 176 251 174 243Z"
                  fill="#171412"
                  opacity=".38"
                />

                <path
                  d="M210 259 C216 252 226 254 230 260 C234 267 224 274 216 271 C210 269 207 264 210 259Z"
                  fill="#171412"
                  opacity=".42"
                />

                <path
                  d="M187 266 C193 261 201 263 204 268"
                  stroke="#D0A078"
                  strokeWidth=".9"
                  opacity=".3"
                  fill="none"
                />

                {/* Small impact craters */}
                <circle cx="187" cy="232" r="3.2" fill="#171412" opacity=".4" />
                <circle
                  cx="186.3"
                  cy="231.3"
                  r="1.3"
                  fill="#D0A078"
                  opacity=".35"
                />

                <circle cx="222" cy="244" r="2.5" fill="#171412" opacity=".4" />
                <circle
                  cx="221.5"
                  cy="243.5"
                  r=".9"
                  fill="#D0A078"
                  opacity=".3"
                />

                {/* <circle cx="199" cy="276" r="2" fill="#171412" opacity=".35" /> */}

                {/* Fine terrain contours */}
                <path
                  d="M171 250 C183 242 193 244 202 248 M207 226 C217 222 226 228 231 234 M204 274 C216 269 226 273 232 278"
                  stroke="#D0A078"
                  strokeWidth=".65"
                  opacity=".2"
                  fill="none"
                />
              </motion.g>
            </g>

            {/* Moons passing in front of the planet */}
            <motion.g
              style={{
                x: innerMoonX,
                y: innerMoonY,
                opacity: innerMoonFrontOpacity,
              }}
            >
              <circle cx="205" cy="250" r="2" fill="#D6AD86" opacity=".9" />
              <circle
                cx="205"
                cy="250"
                r="3.5"
                fill="#B57E4E"
                opacity=".12"
                filter="url(#work-soft-glow)"
              />
            </motion.g>

            <motion.g
              style={{
                x: middleMoonX,
                y: middleMoonY,
                opacity: middleMoonFrontOpacity,
              }}
            >
              <circle cx="205" cy="250" r="1.7" fill="#C69A72" opacity=".85" />
              <circle
                cx="205"
                cy="250"
                r="3"
                fill="#B57E4E"
                opacity=".12"
                filter="url(#work-soft-glow)"
              />
            </motion.g>

            <motion.g
              style={{
                x: outerMoonX,
                y: outerMoonY,
                opacity: outerMoonFrontOpacity,
              }}
            >
              <circle cx="205" cy="250" r="2.3" fill="#D0A078" opacity=".9" />
              <circle
                cx="205"
                cy="250"
                r="4"
                fill="#B57E4E"
                opacity=".1"
                filter="url(#work-soft-glow)"
              />
            </motion.g>

            {/* Atmospheric highlight */}
            <path
              d="M181 225 C191 217 207 216 220 223"
              stroke="#D0A078"
              strokeWidth="1.3"
              strokeLinecap="round"
              opacity=".55"
              filter="url(#work-soft-glow)"
              fill="none"
            />

            {/* Planet outline */}
            <circle
              cx="205"
              cy="250"
              r="29"
              stroke="#C18B5E"
              strokeOpacity=".25"
              fill="none"
            />
          </g>

          {/* Main world — right */}
          <g transform="translate(-85 5) scale(1.08)">
            <defs>
              <clipPath id="work-main-clip">
                <circle cx="430" cy="330" r="76" />
              </clipPath>
            </defs>

            <circle
              cx="430"
              cy="330"
              r="105"
              fill="#A87950"
              opacity=".12"
              filter="url(#work-glow)"
            />

            <circle
              cx="430"
              cy="330"
              r="81"
              fill="url(#work-atmosphere)"
              filter="url(#work-soft-glow)"
              opacity=".8"
            />

            <circle cx="430" cy="330" r="76" fill="url(#work-main-planet)" />

            <g clipPath="url(#work-main-clip)">
              {/* Living planetary illumination */}
              <motion.circle
                cx="430"
                cy="330"
                r="76"
                fill="url(#work-planet-light)"
                animate={reduceMotion ? undefined : { opacity: [0.7, 1, 0.7] }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Slowly rotating surface details */}
              <motion.g
                style={{ transformOrigin: "430px 330px" }}
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{
                  duration: 240,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {/* Subtle planetary surface bands */}

                {/* Subtle planetary surface bands */}
                <path
                  d="M365 288 C389 276 414 282 439 273 C463 265 485 274 496 284"
                  stroke="#D0A078"
                  strokeWidth="9"
                  opacity=".12"
                  fill="none"
                />
                <path
                  d="M356 319 C383 306 410 315 438 305 C461 297 485 303 500 313"
                  stroke="#C18B5E"
                  strokeWidth="5"
                  opacity=".18"
                  fill="none"
                />
                <path
                  d="M359 359 C386 348 411 355 440 345 C462 337 482 341 497 350"
                  stroke="#D0A078"
                  strokeWidth="8"
                  opacity=".12"
                  fill="none"
                />
                <path
                  d="M380 382 C402 372 430 378 456 366"
                  stroke="#C18B5E"
                  strokeWidth="3"
                  opacity=".12"
                  fill="none"
                />

                {/* Organic surface formations */}
                <g opacity=".24">
                  <path
                    d="M380 286 C388 278 400 281 405 291 C409 300 399 306 390 301 C383 298 375 293 380 286Z"
                    fill="#D0A078"
                  />
                  <path
                    d="M437 304 C446 294 460 299 464 310 C467 320 456 327 448 321 C440 316 432 312 437 304Z"
                    fill="#B57E4E"
                  />
                  <path
                    d="M395 350 C404 340 417 344 421 355 C424 365 413 373 404 368 C397 364 390 357 395 350Z"
                    fill="#D0A078"
                  />
                  <path
                    d="M452 361 C462 353 474 359 476 369 C477 378 466 384 458 378Z"
                    fill="#C18B5E"
                  />
                </g>

                {/* Fine surface contours */}
                <g fill="none" stroke="#D0A078" strokeWidth=".8" opacity=".18">
                  <path d="M374 301 C390 294 404 298 419 291" />
                  <path d="M382 337 C399 330 414 334 431 326" />
                  <path d="M400 375 C419 367 439 371 456 361" />
                </g>
              </motion.g>
            </g>

            <circle
              cx="430"
              cy="330"
              r="76"
              stroke="#D0A078"
              strokeOpacity=".34"
              strokeWidth="1"
            />

            {/* Atmospheric edge */}
            <circle
              cx="430"
              cy="330"
              r="76"
              stroke="url(#work-planet-rim)"
              strokeWidth="2"
              opacity=".8"
            />

            {/* Upper-left illuminated edge */}
            <path
              d="M371 299 C380 274 403 257 429 254"
              stroke="#D6AD86"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity=".5"
              filter="url(#work-soft-glow)"
            />

            {/* Tiny illuminated rim */}
            <path
              d="M380 272 C397 258 421 253 443 255"
              stroke="#D6AD86"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity=".55"
              filter="url(#work-soft-glow)"
            />

            {/* Travelling atmospheric glint */}
            <motion.path
              d="M371 299 C380 274 403 257 429 254"
              fill="none"
              stroke="#E2BC96"
              strokeWidth="2"
              strokeLinecap="round"
              filter="url(#work-soft-glow)"
              initial={false}
              animate={
                reduceMotion
                  ? { opacity: 0.25, pathLength: 0.25, pathOffset: 0 }
                  : {
                      opacity: [0, 0.65, 0],
                      pathLength: [0.12, 0.32, 0.12],
                      pathOffset: [0, 0.65, 1],
                    }
              }
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </g>

          {/* Smaller lower world */}
          <g transform="translate(149 3)">
            {/* Soft atmospheric glow */}
            <motion.circle
              cx="280"
              cy="505"
              r="29"
              fill="#B57E4E"
              filter="url(#work-glow)"
              animate={
                reduceMotion ? undefined : { opacity: [0.09, 0.15, 0.09] }
              }
              transition={{
                duration: 17,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              opacity=".12"
            />

            {/* Planet body */}
            <circle cx="280" cy="505" r="19" fill="url(#work-small-planet)" />

            <g clipPath="url(#work-lower-clip)">
              {/* Soft upper-left surface illumination */}
              <ellipse
                cx="275"
                cy="499"
                rx="11"
                ry="8"
                fill="#D6AD86"
                opacity=".09"
                filter="url(#work-soft-glow)"
              />
            </g>

            {/* Slowly rotating surface */}
            <g clipPath="url(#work-lower-clip)">
              <motion.g
                style={{ transformOrigin: "280px 505px" }}
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{
                  duration: 220,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <g opacity=".3">
                  <circle cx="273" cy="500" r="4" fill="#171517" />
                  <circle cx="286" cy="509" r="3" fill="#171517" />
                  <circle cx="280" cy="495" r="1.5" fill="#D0A078" />
                </g>

                <path
                  d="M268 500 C275 495 285 496 291 492 M268 508 C276 503 285 505 292 500"
                  stroke="#C69A72"
                  strokeWidth="1.1"
                  opacity=".3"
                  fill="none"
                />

                {/* A few fine surface contours */}
                <path
                  d="M271 512 C277 509 284 511 289 514"
                  stroke="#D0A078"
                  strokeWidth=".7"
                  opacity=".2"
                  fill="none"
                />
              </motion.g>
            </g>

            {/* Subtle illuminated edge */}
            <path
              d="M266 497 C269 491 278 487 286 490"
              stroke="#D6AD86"
              strokeWidth=".9"
              strokeLinecap="round"
              opacity=".4"
              fill="none"
              filter="url(#work-soft-glow)"
            />

            {/* Planet outline */}
            <circle
              cx="280"
              cy="505"
              r="19"
              stroke="#C18B5E"
              strokeOpacity=".3"
              fill="none"
            />
          </g>

          {/* Small distant moon — follows its existing orbital path */}
          <g transform="translate(-75 105)">
            <motion.g style={{ x: moonX, y: moonY }}>
              <defs>
                <clipPath id="work-moon-clip">
                  <circle cx="560" cy="190" r="11" />
                </clipPath>
              </defs>

              {/* Soft atmospheric glow */}
              <motion.circle
                cx="560"
                cy="190"
                r="19"
                fill="#B57E4E"
                animate={
                  reduceMotion
                    ? undefined
                    : { opacity: [0.1, 0.19, 0.1], r: [18, 20, 18] }
                }
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                opacity=".13"
                filter="url(#work-glow)"
              />

              {/* Moon body */}
              <circle cx="560" cy="190" r="11" fill="url(#work-moon-light)" />

              <g clipPath="url(#work-moon-clip)">
                {/* Slowly rotating surface */}
                <motion.g
                  style={{ transformOrigin: "560px 190px" }}
                  animate={reduceMotion ? undefined : { rotate: 360 }}
                  transition={{
                    duration: 180,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {/* Surface shading */}
                  <ellipse
                    cx="566"
                    cy="184"
                    rx="7"
                    ry="10"
                    fill="#171412"
                    opacity=".48"
                  />

                  {/* Small craters */}
                  <circle
                    cx="556"
                    cy="186"
                    r="2.1"
                    fill="#514337"
                    opacity=".65"
                  />
                  <circle
                    cx="562"
                    cy="193"
                    r="1.5"
                    fill="#302822"
                    opacity=".65"
                  />
                  <circle cx="554" cy="194" r="1" fill="#D0A078" opacity=".3" />

                  {/* Subtle surface details */}
                  <path
                    d="M554 182 C557 180 560 181 562 184"
                    stroke="#D0A078"
                    strokeWidth=".7"
                    opacity=".25"
                    fill="none"
                  />
                  <path
                    d="M563 196 C566 193 568 194 570 196"
                    stroke="#D0A078"
                    strokeWidth=".6"
                    opacity=".2"
                    fill="none"
                  />
                </motion.g>

                {/* Illuminated side facing the main planet */}
                <path
                  d="M551 190 C553 197 559 202 565 200"
                  stroke="#D6AD86"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity=".65"
                  filter="url(#work-soft-glow)"
                />

                <path
                  d="M551 190 C553 196 558 199 563 199"
                  stroke="#D6AD86"
                  strokeWidth=".9"
                  strokeLinecap="round"
                  opacity=".7"
                />
              </g>

              {/* Fine atmospheric edge */}
              <circle
                cx="560"
                cy="190"
                r="11"
                stroke="#C18B5E"
                strokeOpacity=".38"
                strokeWidth=".8"
              />
            </motion.g>
          </g>

          {/* Small satellite — outer trajectory */}
          <g transform="translate(67 -156)">
            <motion.g style={{ x: satelliteX, y: satelliteY }}>
              {/* Satellite atmospheric glow */}
              <circle
                cx="580"
                cy="443"
                r="11"
                fill="#B57E4E"
                opacity=".13"
                filter="url(#work-glow)"
              />

              {/* Solar panel glow */}
              <path
                d="M564 443 H575 M585 443 H596"
                stroke="#D0A078"
                strokeWidth="3"
                opacity=".25"
                filter="url(#work-soft-glow)"
              />

              {/* Left solar panel */}
              <rect
                x="564"
                y="440"
                width="11"
                height="6"
                rx=".8"
                fill="#211B18"
                stroke="#B57E4E"
                strokeWidth=".7"
              />

              <path
                d="M567.5 440 V446 M571 440 V446"
                stroke="#C18B5E"
                strokeWidth=".45"
                opacity=".75"
              />

              {/* Right solar panel */}
              <rect
                x="585"
                y="440"
                width="11"
                height="6"
                rx=".8"
                fill="#211B18"
                stroke="#B57E4E"
                strokeWidth=".7"
              />

              <path
                d="M588.5 440 V446 M592 440 V446"
                stroke="#C18B5E"
                strokeWidth=".45"
                opacity=".75"
              />

              {/* Moving solar panel reflection */}
              <motion.g
                initial={false}
                animate={
                  reduceMotion
                    ? { opacity: 0.25 }
                    : { opacity: [0.1, 0.7, 0.1], x: [0, 2, 0] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <path
                  d="M565 443 H574 M586 443 H595"
                  stroke="#E2BC96"
                  strokeWidth=".7"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Connecting arms */}
              <path
                d="M575 443 H577 M583 443 H585"
                stroke="#D0A078"
                strokeWidth=".8"
              />

              {/* Central satellite body */}
              <path
                d="M577 440.5 L580 439.5 L583 440.5 L584 443 L583 445.5 L580 446.5 L577 445.5 L576 443 Z"
                fill="#30251F"
                stroke="#D0A078"
                strokeWidth=".8"
              />

              {/* Metallic body highlight */}
              <path
                d="M578 441.5 L580 440.5 L582 441.2"
                stroke="#E2BC96"
                strokeWidth=".65"
                strokeLinecap="round"
                opacity=".7"
              />

              {/* Instrument lens */}
              <circle cx="580" cy="443" r="1.3" fill="#D6AD86" />

              <circle cx="580" cy="443" r=".5" fill="#FFF0DC" />

              {/* Antenna */}
              <path
                d="M580 439.5 L583 435"
                stroke="#C18B5E"
                strokeWidth=".7"
                strokeLinecap="round"
              />

              {/* Illuminated antenna tip */}
              <circle
                cx="583"
                cy="435"
                r="1.5"
                fill="#D6AD86"
                opacity=".2"
                filter="url(#work-soft-glow)"
              />
              <circle cx="583" cy="435" r=".8" fill="#F0D2B2" opacity=".85" />

              {/* Blinking transmission light */}
              <motion.circle
                cx="580"
                cy="437"
                r="1"
                fill="#E3B68C"
                animate={reduceMotion ? undefined : { opacity: [0.2, 1, 0.2] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Transmission pulse */}
              <motion.circle
                cx="580"
                cy="437"
                r="2"
                fill="none"
                stroke="#D0A078"
                strokeWidth=".5"
                animate={
                  reduceMotion
                    ? undefined
                    : { opacity: [0, 0.55, 0], r: [1.5, 5, 1.5] }
                }
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />

              {/* Tiny rear stabilizer */}
              <path
                d="M578 446 L576.5 448 M582 446 L583.5 448"
                stroke="#B57E4E"
                strokeWidth=".65"
                strokeLinecap="round"
                opacity=".7"
              />
            </motion.g>
          </g>

          {/* Cassiopeia — The Queen */}
          <g transform="translate(150 10)">
            {/* Fine constellation connections */}
            <path
              d="
            M315 100
            L340 72
            L365 108
            L390 78
            L415 105
         "
              fill="none"
              stroke="#D6AD86"
              strokeWidth=".8"
              strokeDasharray="2 3"
              opacity=".22"
            />

            {/* Five stars */}
            {[
              [315, 100, 2.0],
              [340, 72, 2.2],
              [365, 108, 1.8],
              [390, 78, 2.1],
              [415, 105, 2.0],
            ].map(([cx, cy, r], index) => (
              <g key={`cassiopeia-${index}`}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={r * 3.5}
                  fill="#D6AD86"
                  opacity=".07"
                />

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
                    delay: index * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </g>
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
