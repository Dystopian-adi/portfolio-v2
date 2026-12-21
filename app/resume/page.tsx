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
import PageResumeVisual from "@/components/PageResumeVisual";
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
        {/* PAGE INTRO */}
        <section className="relative isolate flex min-h-[calc(100svh-80px)] flex-col overflow-hidden border-b border-border">
          {/* SUBTLE AMBIENCE */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 -z-10 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(181,126,78,0.08)_0%,rgba(181,126,78,0.025)_42%,transparent_70%)] blur-2xl"
          />

          {/* RESUME VISUAL */}
          <div className="pointer-events-none absolute -right-[7%] top-[45%] z-0 hidden h-[760px] w-[65%] max-w-[900px] -translate-y-1/2 lg:block">
            <PageResumeVisual
              shouldReduceMotion={shouldReduceMotion === true}
              className="absolute right-0 top-0 h-[760px] w-auto max-w-none"
            />
          </div>

          <div className="relative z-10 mx-auto flex w-[92%] max-w-[1680px] flex-1 flex-col justify-between py-20 sm:py-24 lg:py-28">
            {/* INTRODUCTION */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="my-auto"
            >
              <p className="mb-8 font-mono text-xs font-medium tracking-[0.18em] text-accent">
                Professional profile
              </p>

              <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
                <div className="max-w-5xl">
                  <h1 className="text-[clamp(3.75rem,8vw,8rem)] font-medium leading-[0.94] tracking-[-0.08em] text-foreground">
                    The experience
                    <br />
                    <span className="font-display font-normal italic text-accent">
                      behind the work.
                    </span>
                  </h1>

                  <p className="mt-10 max-w-2xl text-base leading-8 text-muted sm:mt-12 sm:text-lg sm:leading-9">
                    A closer look at my professional experience, technical
                    background and the applications I&apos;ve worked on.
                    Download my resume or browse it below.
                  </p>

                  {/* ACTIONS */}
                  <div className="mt-8 flex flex-wrap justify-start gap-3 sm:mt-10 lg:justify-start">
                    {/* PRIMARY */}
                    <a
                      href={resumePath}
                      download
                      className="group inline-flex h-14 items-center justify-center gap-3 rounded-full border border-accent bg-accent px-7 text-[13px] font-medium tracking-wide text-background shadow-[0_0_20px_rgba(181,126,78,0.08)] transition-all duration-500 hover:border-accent-light hover:bg-accent-light hover:shadow-[0_0_28px_rgba(181,126,78,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ArrowDownToLine
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-y-0.5"
                      />
                      Download PDF
                    </a>

                    {/* SECONDARY */}
                    <a
                      href={resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-14 items-center justify-center gap-3 rounded-full border border-border bg-transparent px-7 text-[13px] font-medium tracking-wide text-foreground transition-all duration-500 hover:border-accent/60 hover:bg-accent/[0.05] hover:shadow-[0_0_22px_rgba(181,126,78,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      Open separately
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* HIGHLIGHTS */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="mt-20 grid grid-cols-1 gap-8 border-y border-border py-8 sm:grid-cols-3 sm:gap-8 sm:py-9 lg:mt-24"
            >
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <Icon
                      size={19}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-accent"
                    />

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                        {item.label}
                      </p>
                      <p className="mt-2 text-base text-foreground sm:text-lg">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* DOCUMENT VIEWER */}
        <section className="border-b border-border">
          <div className="mx-auto w-[92%] max-w-[1680px] py-20 sm:py-24 lg:py-28">
            {/* SECTION INTRO */}
            <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="eyebrow mb-5">01 / The document</p>

                <h2 className="section-heading">
                  My{" "}
                  <span className="font-display font-normal italic text-accent">
                    resume.
                  </span>
                </h2>

                <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
                  A detailed overview of my professional experience, technical
                  skills and selected work.
                </p>
              </div>

              <a
                href={resumePath}
                download
                className="group inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2.5 rounded-full border border-border bg-surface/40 px-5 text-xs font-medium tracking-wide text-muted transition-all duration-500 hover:border-accent/60 hover:bg-accent/[0.06] hover:text-accent hover:shadow-[0_0_20px_rgba(181,126,78,0.08)] lg:mb-2"
              >
                <ArrowDownToLine
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
                Download
              </a>
            </div>

            {/* PDF VIEWER */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="overflow-hidden border border-border bg-[#252525] shadow-soft-dark"
            >
              {/* VIEWER HEADER */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#1c1c1c] px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <FileText size={15} className="text-accent" />
                  <span className="text-xs text-white/75">
                    Aditya Bhatt — Resume.pdf
                  </span>
                </div>

                <span className="hidden font-mono text-[10px] tracking-[0.14em] text-white/35 sm:inline">
                  PDF DOCUMENT
                </span>
              </div>

              {/* DOCUMENT */}
              <div className="relative h-[70vh] min-h-[550px] bg-[#252525] sm:h-[90vh] sm:min-h-[800px]">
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
                Interested in discussing a role or project? I&apos;d be happy to
                hear from you.
              </p>

              <a
                href="/contact"
                className="group inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2.5 rounded-full border border-border bg-surface/40 px-5 text-xs font-medium tracking-wide text-muted transition-all duration-500 hover:border-accent/60 hover:bg-accent/[0.06] hover:text-accent hover:shadow-[0_0_20px_rgba(181,126,78,0.08)]"
              >
                Get in touch
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
