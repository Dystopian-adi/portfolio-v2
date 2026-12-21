/** Extra depth for the beacon: a sky behind the constellations, and signal rings. */
const stars = Array.from({ length: 90 }, (_, i) => ({
  x: ((i * 197) % 1000) - 220,
  y: (i * 113 + (i % 7) * 41) % 720,
  r: 0.5 + (i % 4) * 0.35,
  delay: (i % 9) * 0.5,
}));

const clouds = [
  { cx: 520, cy: 210, r: 250, color: "#B57E4E", opacity: 0.22 },
  { cx: 160, cy: 210, r: 230, color: "#8A4B32", opacity: 0.2 },
  { cx: 460, cy: 500, r: 210, color: "#3B4A6B", opacity: 0.2 },
];

const meteors = [
  // arcs above Saptarishi and the sun
  { path: "M-40 150 C170 20 420 0 760 66", dur: "11s", begin: "0s" },
  // passes behind the Orion constellation
  { path: "M-40 640 C200 500 420 400 760 330", dur: "14s", begin: "4s" },
];

export function ContactSky({ animate }: { animate: boolean }) {
  return (
    <g aria-hidden="true">
      <defs>
        {clouds.map((c, i) => (
          <radialGradient key={i} id={`contact-cloud-${i}`}>
            <stop offset="0%" stopColor={c.color} stopOpacity={c.opacity} />
            <stop offset="100%" stopColor={c.color} stopOpacity="0" />
          </radialGradient>
        ))}
        <linearGradient id="contact-ice-trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7FB6D9" stopOpacity="0" />
          <stop offset="100%" stopColor="#DDF3FF" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {clouds.map((c, i) => (
        <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill={`url(#contact-cloud-${i})`} />
      ))}

      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#E8D8C5" opacity="0.35">
          {animate && i % 3 === 0 && (
            <animate attributeName="opacity" values="0.15;0.8;0.15" dur="4s" begin={`${s.delay}s`} repeatCount="indefinite" />
          )}
        </circle>
      ))}

      {meteors.map((m) => (
        <g key={m.path}>
          <path d={m.path} stroke="#9CC4DC" strokeOpacity="0.1" strokeDasharray="2 7" />
          {animate && (
            <g opacity="0">
              <path d="M-95 0 L0 -3.5 L0 3.5 Z" fill="url(#contact-ice-trail)" />
              <circle r="9" fill="#9FD3F2" opacity="0.2" />
              <circle r="3.5" fill="#EAF8FF" />
              <animateMotion path={m.path} dur={m.dur} begin={m.begin} rotate="auto" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur={m.dur} begin={m.begin} repeatCount="indefinite" />
            </g>
          )}
        </g>
      ))}
    </g>
  );
}

export function SignalRings({ animate }: { animate: boolean }) {
  return (
    <g aria-hidden="true">
      {/* Signal leaving the beacon, and arriving at the sun */}
      {animate &&
        [
          { cx: 68, cy: 484, from: 8, to: 80 },
          { cx: 510, cy: 155, from: 112, to: 80 },
        ].flatMap((ring) =>
          [0, 1, 2].map((n) => (
            <circle key={`${ring.cx}-${n}`} cx={ring.cx} cy={ring.cy} r={ring.from} fill="none" stroke="#E2B17A" opacity="0">
              <animate attributeName="r" values={`${ring.from};${ring.to}`} dur="4.5s" begin={`${n * 1.5}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;0.5;0" dur="4.5s" begin={`${n * 1.5}s`} repeatCount="indefinite" />
            </circle>
          )),
        )}
    </g>
  );
}
