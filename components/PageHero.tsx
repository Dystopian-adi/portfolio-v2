"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, type LucideIcon } from "lucide-react";
import StarField from "@/components/StarField";

export type Highlight = { icon: LucideIcon; title: string; text: ReactNode };

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description: ReactNode;
  visual: ReactNode;
  highlights: Highlight[];
  scrollTo: string; // id of the next section
  children?: ReactNode; // optional buttons under the description
};

/** Full-screen page intro, matching About's heading and visual placement. The highlights strip sits in the same place on every page. */
export default function PageHero({
  eyebrow,
  title,
  description,
  visual,
  highlights,
  scrollTo,
  children,
}: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[calc(100svh-76px)] flex-col overflow-hidden border-b border-border">
      <StarField />

      <div className="pointer-events-none absolute right-0 top-1/2 z-0 hidden w-[52%] max-w-[760px] -translate-y-1/2 lg:block">
        {visual}
      </div>

      {/* Top padding equals the bottom block's height, so this stays dead centre */}
      <div className="mx-auto flex w-[92%] max-w-[1680px] flex-1 items-center py-20 lg:pb-6 lg:pt-6 [@media(min-height:820px)]:lg:pb-0 [@media(min-height:820px)]:lg:pt-36">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="relative z-10"
        >
          {eyebrow && (
            <p className="absolute bottom-full mb-6 font-mono text-xs font-medium tracking-[0.18em] text-accent">
              {eyebrow}
            </p>
          )}
          <h1 className="max-w-[1200px] text-[clamp(3.5rem,7.2vw,7.5rem)] font-medium leading-[0.94] tracking-[-0.08em] text-foreground">
            {title}
          </h1>
          {/* Three lines tall, so a longer description doesn't push the heading up */}
          <div className={`mt-10 max-w-2xl sm:mt-12 ${children ? "lg:h-[108px]" : "sm:h-[108px]"}`}>
            <p className="text-base leading-8 text-muted sm:text-lg sm:leading-9">
              {description}
            </p>
          </div>
          {children}
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto flex w-[92%] max-w-[1680px] flex-col justify-end lg:h-36">
        {/* Outer items align with the page edges, the middle one with the centre */}
        <div className="grid gap-6 sm:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex items-center gap-4 sm:[&:nth-child(2)]:justify-self-center sm:[&:nth-child(3)]:justify-self-end"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/5 text-accent shadow-[0_0_24px_rgba(181,126,78,0.18)]">
                <Icon size={19} strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-sm text-foreground">{title}</p>
                <p className="text-xs leading-6 text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>

        <a
          href={`#${scrollTo}`}
          className="mx-auto flex w-fit items-center gap-3 pb-7 pt-8 text-[10px] uppercase tracking-[0.22em] text-subtle transition-colors hover:text-accent"
        >
          Scroll to explore
          <ArrowDown size={13} />
        </a>
      </div>
    </section>
  );
}
