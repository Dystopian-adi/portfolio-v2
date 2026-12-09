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
        <section className="page-container section-spacing pb-16 sm:pb-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.12,
                },
              },
            }}
          >
            <motion.p variants={reveal} className="eyebrow mb-5">
              A little about me
            </motion.p>

            <motion.h1
              variants={reveal}
              className="max-w-4xl font-display text-5xl leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            >
              Building software with
              <span className="italic text-accent"> purpose.</span>
            </motion.h1>

            <motion.p
              variants={reveal}
              className="muted-text mt-7 max-w-2xl text-base leading-8 sm:text-lg"
            >
              I&apos;m Aditya, a backend-focused PHP and Laravel developer
              interested in building practical applications, reliable
              integrations and systems that solve real business problems.
            </motion.p>
          </motion.div>

          {/* PROFILE */}
          <div className="mt-14 grid grid-cols-1 items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16 lg:mt-20">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="absolute -inset-3 rounded-2xl border border-accent/20" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-surface">
                <Image
                  src="/images/avatar1.png"
                  alt="Aditya Bhatt"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <p className="font-display text-2xl text-white">
                    Aditya Bhatt
                  </p>
                  <p className="mt-1 text-xs tracking-wide text-white/70">
                    PHP &amp; Laravel Developer
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="space-y-6"
            >
              <p className="eyebrow">The person behind the code</p>

              <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
                Backend is where I&apos;m most at home.
              </h2>

              <div className="space-y-4 text-sm leading-8 text-muted sm:text-base">
                <p>
                  I have over five years of experience working primarily with
                  PHP and web application development. Laravel is my main
                  framework, alongside experience with CodeIgniter, Yii and
                  Moodle development.
                </p>

                <p>
                  My work has involved more than writing new features. I&apos;ve
                  maintained existing applications, modernized legacy
                  dependencies, developed custom plugins, built business
                  workflows and integrated third-party services.
                </p>

                <p>
                  I enjoy the backend challenges behind an application: how data
                  moves through a system, how payments are handled, how
                  different services communicate and how business operations
                  translate into reliable software.
                </p>

                <p>
                  I also work with React and Next.js when a project calls for
                  frontend development. I&apos;m interested in becoming a
                  stronger full-stack engineer while keeping backend engineering
                  as my core focus.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Github size={18} />
                </a>

                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href={`mailto:${site.email}`}
                  aria-label="Send me an email"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Mail size={18} />
                </a>

                <span className="ml-1 h-5 w-px bg-border" />

                <span className="text-xs text-muted">
                  Hyderabad, India · Open to remote opportunities
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* WHAT I DO */}
        <section className="border-y border-border bg-surface/40 py-20 sm:py-24">
          <div className="page-container">
            <div className="mb-10 max-w-2xl">
              <p className="eyebrow mb-3">01 / What I do</p>
              <h2 className="section-heading">Areas I work in.</h2>
              <p className="muted-text mt-4 text-sm leading-7">
                My experience sits primarily around backend development,
                application workflows and connecting systems together.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {capabilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: shouldReduceMotion ? 0 : index * 0.07,
                    }}
                    className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 sm:p-8"
                  >
                    <Icon className="mb-6 text-accent" size={23} />

                    <h3 className="font-display text-xl text-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="page-container section-spacing">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow mb-3">02 / Experience</p>
            <h2 className="section-heading">Work that shaped my experience.</h2>
            <p className="muted-text mt-4 text-sm leading-7">
              A selection of the applications and engineering challenges
              I&apos;ve worked on throughout my development journey.
            </p>
          </div>

          <div className="relative">
            <div className="absolute bottom-5 left-[19px] top-5 hidden w-px bg-border sm:block" />

            <div className="space-y-5">
              {experience.map((item, index) => (
                <motion.article
                  key={item.number}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                  }}
                  className="relative grid grid-cols-1 gap-4 rounded-xl border border-border bg-surface p-6 sm:grid-cols-[40px_1fr] sm:gap-6 sm:p-8"
                >
                  <div className="relative z-10 hidden h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-background text-xs text-accent sm:flex">
                    {item.number}
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-accent">
                      {item.title}
                    </p>

                    <h3 className="mt-2 font-display text-2xl text-foreground">
                      {item.subtitle}
                    </h3>

                    <p className="mt-4 max-w-3xl text-sm leading-8 text-muted">
                      {item.description}
                    </p>

                    <p className="mt-5 border-t border-border pt-4 text-[10px] uppercase tracking-[0.12em] text-subtle">
                      {item.technologies}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section className="border-y border-border bg-surface/40 py-20 sm:py-24">
          <div className="page-container">
            <div className="mb-12 max-w-2xl">
              <p className="eyebrow mb-3">03 / How I approach development</p>
              <h2 className="section-heading">
                Good software goes beyond code.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {principles.map((item) => (
                <div key={item.number} className="border-t border-border pt-6">
                  <span className="font-display text-3xl italic text-accent/70">
                    {item.number}
                  </span>

                  <h3 className="mt-5 font-display text-xl text-foreground">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNOLOGY TOOLKIT */}
        <section className="page-container section-spacing">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow mb-3">04 / Technology</p>
            <h2 className="section-heading">My toolkit.</h2>
            <p className="muted-text mt-4 text-sm leading-7">
              Technologies I&apos;ve worked with across professional
              applications and personal projects. My strongest experience is in
              PHP and Laravel.
            </p>
          </div>

          <div className="space-y-0">
            {technologyGroups.map((group) => (
              <div
                key={group.title}
                className="grid grid-cols-1 gap-4 border-t border-border py-6 sm:grid-cols-[190px_1fr] sm:gap-8"
              >
                <h3 className="text-sm text-foreground">{group.title}</h3>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border bg-surface px-3 py-2 text-xs text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CURRENT DIRECTION */}
        <section className="page-container pb-24 sm:pb-32">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface px-7 py-10 sm:px-12 sm:py-14">
            <div className="ambient-glow pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full opacity-30" />

            <div className="relative max-w-2xl">
              <p className="eyebrow mb-4">What&apos;s next</p>

              <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
                Always building.
                <span className="italic text-accent"> Always learning.</span>
              </h2>

              <p className="muted-text mt-5 text-sm leading-8">
                I&apos;m continuing to deepen my backend engineering skills
                while building more complete applications with Laravel, React
                and TypeScript. I enjoy working on systems where thoughtful
                backend design, integrations and practical product decisions
                come together.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="/work"
                  className="inline-flex items-center gap-3 rounded-full border border-accent bg-accent px-6 py-3 text-xs font-medium tracking-wide text-background transition-colors hover:bg-accent-light"
                >
                  Explore my work
                  <ArrowUpRight size={15} />
                </a>

                <a
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-xs tracking-wide text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Get in touch
                  <Mail size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
