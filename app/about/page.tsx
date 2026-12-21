"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Code2,
  Database,
  Workflow,
  Layers3,
  Server,
  Wrench,
} from "lucide-react";

import Layout from "@/components/layout";
import PageSolarVisual from "@/components/PageSolarVisual";
import { site } from "@/lib/site";

const experience = [
  {
    number: "01",
    title: "Independent application development",
    subtitle: "Stokes Orchard / SHO Inventory Management",
    description:
      "Designed and developed a custom orchard inventory and operations system from the original idea. Built product and stock workflows, barcode generation, delivery scanning, challan management and billing. Integrated a physical weighing scale with PHP through Python and PySerial.",
    technologies: "PHP · MySQL · jQuery · Python · PySerial",
  },
  {
    number: "02",
    title: "Application maintenance and modernization",
    subtitle: "Storage Auction",
    description:
      "Worked on maintaining an existing Yii application, migrating Composer from version 1 to version 2, updating legacy dependencies and resolving package compatibility issues.",
    technologies: "PHP · Yii · Composer",
  },
  {
    number: "03",
    title: "Custom plugin development",
    subtitle: "Evachan — Moodle",
    description:
      "Extended Moodle through custom plugin development across reporting and analytics, student and course management, attendance tracking, payment and enrolment integrations, and administrative functionality.",
    technologies: "PHP · Moodle · Plugin Development",
  },
  {
    number: "04",
    title: "Payment workflows and platform improvements",
    subtitle: "Micro Contributions",
    description:
      "Contributed to a Laravel donation platform through 41 merged pull requests. Worked across recurring payment workflows, Cashfree integrations and webhooks, donor management, admin analytics, WhatsApp notifications, authentication and application reliability.",
    technologies: "Laravel · PHP · Cashfree · Twilio · MySQL",
  },
];

const capabilities = [
  {
    icon: Server,
    title: "Backend engineering",
    description:
      "Building application logic, REST APIs, database-driven features and maintainable backend workflows.",
  },
  {
    icon: Database,
    title: "Data and integrations",
    description:
      "Working with relational databases, payment gateways, webhooks, messaging services and external APIs.",
  },
  {
    icon: Workflow,
    title: "Business workflows",
    description:
      "Turning operational requirements into practical software for inventory, payments, administration and reporting.",
  },
  {
    icon: Layers3,
    title: "Full-stack development",
    description:
      "Working across frontend interfaces and backend services to deliver complete application features.",
  },
];

const technologyGroups = [
  {
    title: "Backend",
    items: ["PHP", "Laravel", "CodeIgniter", "Yii", "Node.js", "Python"],
  },
  {
    title: "Frontend",
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "jQuery",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Databases",
    items: ["MySQL", "MariaDB", "PostgreSQL", "SQLite"],
  },
  {
    title: "Integrations",
    items: [
      "Cashfree",
      "Razorpay",
      "Twilio",
      "REST APIs",
      "Webhooks",
      "reCAPTCHA",
    ],
  },
  {
    title: "Tools & infrastructure",
    items: [
      "Git",
      "Docker",
      "Docker Compose",
      "Composer",
      "Nginx",
      "Postman",
      "PHPUnit",
      "Vercel",
    ],
  },
];

const principles = [
  {
    number: "01",
    title: "Understand the problem first",
    description:
      "I prefer understanding the actual business workflow before deciding how to implement it. The goal is to build something useful, not just add another feature.",
  },
  {
    number: "02",
    title: "Respect existing systems",
    description:
      "A lot of real-world development happens inside established applications. Maintaining compatibility, improving older code and making changes safely are important parts of the work.",
  },
  {
    number: "03",
    title: "Build for practical use",
    description:
      "I value reliable workflows, clear data handling and integrations that work consistently in real application environments.",
  },
];

export default function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" as const },
    },
  };

  return (
    <Layout>
      <main className="min-h-screen overflow-hidden bg-background">
        {/* INTRODUCTION */}
        <section className="relative isolate overflow-hidden border-b border-border">
          {/* SUBTLE AMBIENCE */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 -z-10 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(181,126,78,0.08)_0%,rgba(181,126,78,0.025)_42%,transparent_70%)] blur-2xl"
          />

          <div className="mx-auto w-[92%] max-w-[1680px] py-24 sm:py-28 lg:py-32">
            {/* INTRO HEADING + SOLAR VISUAL */}
            <div className="relative">
              {/* ABOUT SOLAR VISUAL */}
              <div className="pointer-events-none absolute -right-[8%] top-1/2 z-0 hidden w-[48%] max-w-[680px] -translate-y-1/2 lg:block">
                <PageSolarVisual shouldReduceMotion={shouldReduceMotion ?? false} />
              </div>

              {/* INTRO HEADING */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: shouldReduceMotion ? 0 : 0.14,
                    },
                  },
                }}
                className="relative z-10"
              >
                <motion.h1
                  variants={reveal}
                  className="max-w-[1200px] text-[clamp(3.5rem,8.5vw,8.5rem)] font-medium leading-[0.94] tracking-[-0.08em] text-foreground"
                >
                  Building software
                  <br />
                  with{" "}
                  <span className="font-display font-normal italic text-accent">
                    purpose.
                  </span>
                </motion.h1>

                <motion.div
                  variants={reveal}
                  className="mt-10 max-w-2xl sm:mt-12"
                >
                  <p className="text-base leading-8 text-muted sm:text-lg sm:leading-9">
                    I&apos;m Aditya, a backend-focused PHP and Laravel developer
                    interested in building practical applications, reliable
                    integrations and systems that solve real business problems.
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* PROFILE TRANSITION */}
            <div className="mt-20 flex items-center gap-5 sm:mt-24">
              <span className="h-px w-12 bg-accent" />

              <span className="font-mono text-xs font-medium tracking-[0.16em] text-foreground">
                A little about me
              </span>

              <span className="h-px w-12 bg-accent" />
            </div>

            {/* PROFILE */}
            <div className="mt-12 grid items-center gap-12 md:mt-14 md:grid-cols-[0.85fr_1.15fr] lg:gap-28">
              {/* PORTRAIT */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="relative mx-auto w-full max-w-[440px] md:mx-0"
              >
                {/* AMBIENT LIGHT */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-12 -z-10 rounded-full bg-[radial-gradient(ellipse,rgba(181,126,78,0.12)_0%,transparent_68%)] blur-2xl"
                />

                <div className="relative aspect-[4/5] overflow-hidden border border-border bg-surface">
                  <Image
                    src="/images/avatar1.png"
                    alt="Aditya Bhatt"
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, 40vw"
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 sm:p-7">
                    <div>
                      <p className="font-display text-2xl text-white sm:text-3xl">
                        Aditya Bhatt
                      </p>
                      <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/65">
                        PHP &amp; Laravel Developer
                      </p>
                    </div>

                    <span className="font-mono text-[10px] tracking-widest text-white/50">
                      IN / 01
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/80 pt-4">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-subtle">
                    Hyderabad, India
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-accent">
                    Open to opportunities
                  </span>
                </div>
              </motion.div>

              {/* ABOUT TEXT */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: shouldReduceMotion ? 0 : 0.12,
                      delayChildren: shouldReduceMotion ? 0 : 0.25,
                    },
                  },
                }}
                className="relative"
              >
                <motion.h2
                  variants={reveal}
                  className="max-w-2xl text-3xl font-medium leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                >
                  I enjoy solving the problems{" "}
                  <span className="font-display font-normal italic text-accent">
                    behind the product.
                  </span>
                </motion.h2>

                {/* BIOGRAPHY */}
                <div className="mt-8 max-w-2xl space-y-5 text-sm leading-8 text-muted sm:text-base sm:leading-9">
                  <motion.p variants={reveal}>
                    I have over five years of experience working primarily with
                    PHP and web application development. Laravel is my main
                    framework, alongside experience with CodeIgniter, Yii and
                    Moodle development.
                  </motion.p>

                  <motion.p variants={reveal}>
                    My work has involved more than writing new features.
                    I&apos;ve maintained existing applications, modernized
                    legacy dependencies, developed custom plugins, built
                    business workflows and integrated third-party services.
                  </motion.p>

                  <motion.p variants={reveal}>
                    I enjoy the backend challenges behind an application: how
                    data moves through a system, how payments are handled, how
                    different services communicate and how business operations
                    translate into reliable software.
                  </motion.p>

                  <motion.p variants={reveal}>
                    I also work with React and Next.js when a project calls for
                    frontend development. I&apos;m interested in becoming a
                    stronger full-stack engineer while keeping backend
                    engineering as my core focus.
                  </motion.p>
                </div>

                {/* SOCIAL LINKS */}
                <motion.div
                  variants={reveal}
                  className="mt-9 flex flex-wrap items-center gap-3 border-t border-border/80 pt-7"
                >
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 hover:border-accent hover:bg-accent/5 hover:text-accent"
                  >
                    <Github size={17} />
                  </a>

                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 hover:border-accent hover:bg-accent/5 hover:text-accent"
                  >
                    <Linkedin size={17} />
                  </a>

                  <a
                    href={`mailto:${site.email}`}
                    aria-label="Send me an email"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 hover:border-accent hover:bg-accent/5 hover:text-accent"
                  >
                    <Mail size={17} />
                  </a>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* WHAT I DO */}
        <section className="relative border-y border-border bg-surface/30">
          <div className="mx-auto w-[92%] max-w-[1680px] py-24 sm:py-28 lg:py-32">
            {/* SECTION INTRO */}
            <div className="mb-14 max-w-3xl lg:mb-16">
              <p className="eyebrow mb-5">01 / What I do</p>

              <h2 className="section-heading">
                Areas
                <br />
                <span className="font-display font-normal italic text-accent">
                  I work in.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                My experience sits primarily around backend development,
                application workflows and connecting systems together.
              </p>
            </div>

            {/* CAPABILITIES */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
              {capabilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: shouldReduceMotion ? 0 : index * 0.07,
                    }}
                    className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden border border-border bg-surface p-7 transition-all duration-300 hover:border-accent/40 sm:p-9 lg:p-10"
                  >
                    <div className="flex items-start justify-between">
                      <Icon
                        size={25}
                        strokeWidth={1.4}
                        className="text-accent transition-transform duration-300 group-hover:scale-110"
                      />

                      <span className="text-subtle opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <div className="mt-12">
                      <h3 className="font-display text-2xl text-foreground sm:text-3xl">
                        {item.title}
                      </h3>

                      <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="relative border-y border-border bg-surface/30">
          <div className="mx-auto w-[92%] max-w-[1680px] py-24 sm:py-28 lg:py-32">
            {/* SECTION INTRO */}
            <div className="mb-14 max-w-3xl lg:mb-16">
              <p className="eyebrow mb-5">02 / Experience</p>

              <h2 className="section-heading">
                Work that shaped
                <br />
                <span className="font-display font-normal italic text-accent">
                  my experience.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                A selection of the applications and engineering challenges
                I&apos;ve worked on throughout my development journey.
              </p>
            </div>

            {/* EXPERIENCE ENTRIES */}
            <div className="relative border-t border-border">
              {/* TIMELINE */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-[5px] top-0 w-px bg-border sm:left-[7px]"
              />

              {experience.map((item, index) => (
                <motion.article
                  key={item.number}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                  }}
                  className="group relative grid gap-6 border-b border-border py-9 pl-8 sm:py-11 sm:pl-12 lg:grid-cols-[1fr_280px] lg:gap-12 lg:py-12"
                >
                  {/* TIMELINE NODE */}
                  <span className="absolute left-0 top-11 flex h-[11px] w-[11px] items-center justify-center rounded-full border border-accent bg-background transition-colors duration-300 group-hover:bg-accent sm:top-[52px] sm:left-[2px]">
                    <span className="h-[3px] w-[3px] rounded-full bg-accent" />
                  </span>

                  {/* PROJECT DETAILS */}
                  <div>
                    <div className="mb-3 flex items-center gap-4">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-subtle">
                        / {item.number}
                      </span>

                      <span className="h-px w-6 bg-accent/50" />

                      <p className="text-[10px] uppercase tracking-[0.18em] text-accent">
                        {item.title}
                      </p>
                    </div>

                    <h3 className="font-display text-2xl text-foreground transition-colors duration-300 group-hover:text-accent sm:text-3xl">
                      {item.subtitle}
                    </h3>

                    <p className="mt-4 max-w-3xl text-sm leading-8 text-muted sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  {/* TECHNOLOGIES */}
                  <div className="lg:pt-1">
                    <p className="mb-3 text-[10px] uppercase tracking-[0.16em] text-subtle">
                      Technologies
                    </p>

                    <p className="text-xs leading-7 text-muted">
                      {item.technologies}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section className="relative border-y border-border bg-surface/30">
          <div className="mx-auto w-[92%] max-w-[1680px] py-24 sm:py-28 lg:py-32">
            {/* SECTION INTRO */}
            <div className="mb-14 max-w-3xl lg:mb-16">
              <p className="eyebrow mb-5">03 / How I approach development</p>

              <h2 className="section-heading">
                Good software goes
                <br />
                <span className="font-display font-normal italic text-accent">
                  beyond code.
                </span>
              </h2>
            </div>

            {/* PRINCIPLES — SOLAR SYSTEM */}
            <div className="relative mt-16">
              {/* DESKTOP SOLAR SYSTEM */}
              <div className="relative mb-10 hidden h-32 md:block">
                {/* CONTINUOUS RAY FROM THE SUN */}
                <div
                  aria-hidden="true"
                  className="absolute left-[calc((100vw-100%)/-2)] right-[calc((100vw-100%)/-2)] top-1/2 -translate-y-1/2"
                >
                  {/* SOFT RAY GLOW */}
                  <div className="absolute -inset-y-3 w-full bg-[linear-gradient(90deg,rgba(181,126,78,0.18),rgba(181,126,78,0.07)_55%,rgba(181,126,78,0.015))] blur-md" />

                  {/* MAIN RAY */}
                  <div className="relative h-px w-full bg-[linear-gradient(90deg,rgba(208,170,130,0.85),rgba(181,126,78,0.55)_55%,rgba(181,126,78,0.16))]" />

                  {/* LIGHT CORE */}
                  <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-accent/70 via-accent/35 to-transparent" />
                </div>

                {/* SUN — PARTIALLY OFFSCREEN AT THE LEFT */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[calc((100vw-100%)/-2-5rem)] top-1/2 z-10 h-40 w-40 -translate-y-1/2"
                >
                  {/* OUTER CORONA */}
                  <div className="absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(181,126,78,0.2)_0%,rgba(181,126,78,0.08)_45%,transparent_72%)] blur-2xl" />

                  {/* SOLAR ATMOSPHERE */}
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(208,157,108,0.18)_0%,rgba(181,126,78,0.08)_48%,transparent_72%)] blur-xl" />

                  {/* SUN BODY */}
                  <div className="absolute inset-5 rounded-full bg-[radial-gradient(circle_at_65%_35%,#d8ad80_0%,#bd895d_28%,#8b5c3c_58%,#493024_82%,#211914_100%)] shadow-[0_0_45px_rgba(181,126,78,0.22)]" />

                  {/* SUBTLE INNER LIGHT */}
                  <div className="absolute inset-5 rounded-full bg-[linear-gradient(145deg,rgba(255,224,185,0.16),transparent_48%,rgba(20,12,8,0.3))]" />
                </div>

                {/* PLANETS — THE PRINCIPLE NUMBERS */}
                <div className="relative grid h-full grid-cols-3">
                  {principles.map((item, index) => (
                    <div
                      key={item.number}
                      className="relative flex items-center justify-center"
                    >
                      {/* ORBIT */}
                      <div
                        aria-hidden="true"
                        className={`absolute h-[76px] w-[76px] rounded-full border border-accent/20 ${
                          index === 1
                            ? "scale-x-[1.35] rotate-[-25deg]"
                            : "scale-x-[1.3] rotate-[25deg]"
                        }`}
                      />

                      {/* PLANET BODY + NUMBER */}
                      <span
                        className={`relative z-10 flex h-[58px] w-[58px] items-center justify-center rounded-full border border-accent/50 font-mono text-sm tracking-wider text-[#E8C5A0] shadow-[0_0_24px_rgba(181,126,78,0.2)] transition-all duration-500 group-hover:border-accent ${
                          index === 0
                            ? "bg-[radial-gradient(circle_at_32%_28%,#9d8065_0%,#594332_48%,#211b17_100%)]"
                            : index === 1
                              ? "bg-[radial-gradient(circle_at_32%_28%,#c69a70_0%,#795438_48%,#292019_100%)]"
                              : "bg-[radial-gradient(circle_at_32%_28%,#b89a78_0%,#674a35_48%,#211b17_100%)]"
                        }`}
                      >
                        {/* PLANET SURFACE */}
                        <span className="absolute inset-0 rounded-full bg-[linear-gradient(145deg,rgba(255,230,195,0.13),transparent_48%,rgba(0,0,0,0.38))]" />

                        <span className="relative">{item.number}</span>
                      </span>

                      {/* LIGHT AROUND PLANET */}
                      <span
                        aria-hidden="true"
                        className="absolute h-20 w-20 rounded-full bg-accent/5 blur-xl"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* PRINCIPLE CONTENT */}
              <div className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-14">
                {principles.map((item, index) => (
                  <motion.article
                    key={item.number}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: shouldReduceMotion ? 0 : index * 0.1,
                    }}
                    className="group relative"
                  >
                    {/* MOBILE PLANET */}
                    <div className="mb-6 flex items-center gap-4 md:hidden">
                      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-[radial-gradient(circle_at_32%_28%,#b89a78_0%,#674a35_48%,#211b17_100%)] font-mono text-xs tracking-wider text-[#E8C5A0] shadow-[0_0_20px_rgba(181,126,78,0.18)]">
                        {item.number}
                      </span>
                      <span className="h-px flex-1 bg-gradient-to-r from-accent/40 to-transparent" />
                    </div>

                    {/* TITLE AND DESCRIPTION */}
                    <div className="border-t border-border pt-6">
                      <h3 className="font-display text-xl text-foreground transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-4 max-w-sm text-sm leading-8 text-muted sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TECHNOLOGY TOOLKIT */}
        <section className="relative border-y border-border bg-surface/30">
          <div className="mx-auto w-[92%] max-w-[1680px] py-24 sm:py-28 lg:py-32">
            {/* SECTION INTRO */}
            <div className="mb-14 max-w-3xl lg:mb-16">
              <p className="eyebrow mb-5">04 / Technology</p>

              <h2 className="section-heading">My toolkit.</h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                Technologies I&apos;ve worked with across professional
                applications and personal projects. My strongest experience is
                in PHP and Laravel.
              </p>
            </div>

            {/* TECHNOLOGY GROUPS */}
            <div className="border-t border-border">
              {technologyGroups.map((group, index) => (
                <motion.div
                  key={group.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : index * 0.07,
                  }}
                  className="grid gap-5 border-b border-border py-8 sm:grid-cols-[220px_1fr] sm:gap-10 sm:py-10 lg:grid-cols-[280px_1fr]"
                >
                  {/* GROUP LABEL */}
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-accent/70">
                      / {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="text-sm font-medium text-foreground sm:text-base">
                      {group.title}
                    </h3>
                  </div>

                  {/* TECHNOLOGY TAGS */}
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((item) => {
                      const isCore = ["PHP", "Laravel"].includes(item);

                      return (
                        <span
                          key={item}
                          className={` border px-3.5 py-2.5 text-xs transition-colors duration-300 ${
                            isCore
                              ? "border-accent/35 bg-accent/10 text-accent-light"
                              : "border-border bg-surface text-muted hover:border-accent/40 hover:text-foreground"
                          }`}
                        >
                          {item}
                        </span>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CURRENT DIRECTION */}
        <section className="relative overflow-hidden border-t border-border">
          {/* SUBTLE AMBIENCE */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(181,126,78,0.08)_0%,rgba(181,126,78,0.025)_42%,transparent_70%)] blur-2xl"
          />

          <div className="relative mx-auto flex min-h-[480px] w-[92%] max-w-[1680px] flex-col justify-between gap-16 py-24 sm:py-28 lg:min-h-[540px] lg:py-32">
            {/* CLOSING STATEMENT */}
            <div>
              <p className="eyebrow mb-8">What&apos;s next</p>

              <h2 className="max-w-5xl text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.98] tracking-[-0.07em] text-foreground">
                There&apos;s always more
                <br />
                <span className="font-display font-normal italic text-accent">
                  to understand. To build.
                </span>
              </h2>
            </div>

            {/* CLOSING DETAILS */}
            <div className="flex flex-col gap-10 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between lg:pt-10">
              <p className="max-w-xl text-sm leading-8 text-muted sm:text-base">
                I&apos;m interested in the engineering behind useful products —
                understanding complex problems, designing reliable systems and
                continuously getting better at the craft.
              </p>

              {/* ACTIONS */}
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                {/* PRIMARY */}
                <a
                  href="/work"
                  className="group inline-flex h-14 items-center justify-center gap-3 rounded-full border border-accent bg-accent px-7 text-[13px] font-medium tracking-wide text-background shadow-[0_0_20px_rgba(181,126,78,0.08)] transition-all duration-500 hover:border-accent-light hover:bg-accent-light hover:shadow-[0_0_28px_rgba(181,126,78,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Explore my work
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                {/* SECONDARY */}
                <a
                  href="/contact"
                  className="group inline-flex h-14 items-center justify-center gap-3 rounded-full border border-border bg-transparent px-7 text-[13px] font-medium tracking-wide text-foreground transition-all duration-500 hover:border-accent/60 hover:bg-accent/[0.05] hover:shadow-[0_0_22px_rgba(181,126,78,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Get in touch
                  <Mail
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
