"use client";

import { motion, useReducedMotion } from "framer-motion";
import PageHero from "@/components/PageHero";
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
        <PageHero
          eyebrow="Professional profile"
          title={
            <>
              The experience
              <br />
              <span className="font-display font-normal italic text-accent">
                behind the work.
              </span>
            </>
          }
          description="A closer look at my professional experience, technical background and the applications I've worked on. Download my resume or browse it below."
          visual={
            <PageResumeVisual
              shouldReduceMotion={shouldReduceMotion === true}
              className="h-auto w-full"
            />
          }
          highlights={highlights.map(({ icon, label, value }) => ({
            icon,
            title: label,
            text: value,
          }))}
          scrollTo="resume-viewer"
        >
          {/* On large screens the asteroids are the buttons */}
          <div className="mt-8 flex flex-wrap gap-3 lg:hidden">
            <a href={resumePath} download className="rounded-full border border-accent px-6 py-3 text-sm text-foreground">
              Download PDF
            </a>
            <a href={resumePath} target="_blank" rel="noopener noreferrer" className="rounded-full border border-border px-6 py-3 text-sm text-muted">
              Open separately
            </a>
          </div>
        </PageHero>

        {/* DOCUMENT VIEWER */}
        <section id="resume-viewer" className="border-b border-border">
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
