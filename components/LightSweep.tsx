"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** A band of warm light that crosses the text once when it scrolls into view. */
export default function LightSweep({
  children,
  delay = 0.3,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <span className="relative inline-block">
      {children}
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          initial={{ backgroundPositionX: "100%" }}
          whileInView={{ backgroundPositionX: "0%" }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.4, delay, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 bg-clip-text text-transparent [&_*]:text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(100deg, transparent 42%, rgba(255,236,200,0.95) 50%, transparent 58%)",
            backgroundSize: "250% 100%",
            WebkitBackgroundClip: "text",
          }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}
