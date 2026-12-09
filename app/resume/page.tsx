"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  FileText,
  MapPin,
} from "lucide-react";

import Layout from "@/components/layout";
import { site } from "@/lib/site";

const highlights = [
  {
    icon: BriefcaseBusiness,
    label: "Experience",
    value: "5+ Years",
  },
  {
    icon: Code2,
    label: "Primary stack",
    value: "PHP & Laravel",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: "Hyderabad, India",
  },
];

export default function ResumePage() {
  const shouldReduceMotion = useReducedMotion();
  const resumePath = "/pdf/aditya_resume.pdf";

  return (
    <Layout>
      <main className="min-h-screen overflow-hidden bg-background">
        {/* HEADER */}
        <section className="page-container pb-12 pt-16 sm:pb-16 sm:pt-24">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow mb-5">Professional profile</p>

            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <h1 className="font-display text-5xl leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                  The experience
                  <br />
                  <span className="italic text-accent">behind the work.</span>
                </h1>

                <p className="muted-text mt-7 max-w-xl text-base leading-8 sm:text-lg">
                  A closer look at my professional experience, technical
                  background and the applications I&apos;ve worked on. Download
                  my resume or browse it below.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={resumePath}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-accent bg-accent px-6 py-3 text-xs font-medium tracking-wide text-background transition-colors hover:bg-accent-light"
                >
                  <ArrowDownToLine size={16} />
                  Download PDF
                </a>

                <a
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-xs tracking-wide text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  Open separately
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* HIGHLIGHTS */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-14 grid grid-cols-1 gap-3 border-y border-border py-6 sm:grid-cols-3 sm:gap-8"
          >
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface">
                    <Icon size={17} className="text-accent" />
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-subtle">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm text-foreground">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </section>

        {/* DOCUMENT VIEWER */}
        <section className="page-container pb-20 sm:pb-28">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface">
                <FileText size={18} className="text-accent" />
              </div>

              <div>
                <h2 className="text-sm font-medium text-foreground">
                  Aditya Bhatt — Resume
                </h2>
                <p className="mt-1 text-xs text-muted">PDF document</p>
              </div>
            </div>

            <a
              href={resumePath}
              download
              className="inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-accent"
            >
              <ArrowDownToLine size={15} />
              Save a copy
            </a>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-xl border border-border bg-surface shadow-soft-dark"
          >
            <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent/80" />
                <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
                  Document preview
                </span>
              </div>

              <span className="hidden text-[10px] tracking-wide text-subtle sm:inline">
                PDF VIEWER
              </span>
            </div>

            <div className="relative h-[65vh] min-h-[500px] bg-[#252525] sm:h-[85vh] sm:min-h-[800px]">
              <iframe
                src={`${resumePath}#toolbar=1&navpanes=0&scrollbar=1`}
                title={`${site.name} resume`}
                className="h-full w-full border-0"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-center border-t border-white/10 bg-[#171717] px-4 py-3 text-center sm:hidden">
                <a
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-white/70 underline decoration-white/30 underline-offset-4"
                >
                  Having trouble viewing the document? Open PDF
                </a>
              </div>
            </div>
          </motion.div>

          {/* FOOTER NOTE */}
          <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-lg text-xs leading-6 text-muted">
              Interested in discussing a role or project? Feel free to get in
              touch. I&apos;d be happy to connect.
            </p>

            <a
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 text-xs tracking-wide text-accent transition-colors hover:text-accent-light"
            >
              Contact me
              <ArrowUpRight size={15} />
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
