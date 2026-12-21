"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
// @ts-expect-error React Toastify provides this stylesheet at runtime without TypeScript declarations.
import "react-toastify/dist/ReactToastify.css";

import Layout from "@/components/layout";
import PageContactVisual from "@/components/PageContactVisual";
import { site } from "@/lib/site";

type FormData = {
  name: string;
  email: string;
  message: string;
};

const initialFormData: FormData = {
  name: "",
  email: "",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.error || "Unable to send your message.");
      }

      toast.success("Message sent successfully. Thanks for reaching out.");
      setFormData(initialFormData);
      form.reset();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      label: "GitHub",
      href: site.github,
      icon: Github,
    },
    {
      label: "LinkedIn",
      href: site.linkedin,
      icon: Linkedin,
    },
  ];

  const entrance = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" as const },
    },
  };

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

          {/* CONTACT VISUAL */}
          <div className="pointer-events-none absolute -right-[7%] top-[45%] z-0 hidden w-[52%] max-w-[760px] -translate-y-1/2 lg:block">
            <PageContactVisual
              shouldReduceMotion={shouldReduceMotion === true}
              className="h-auto w-full"
            />
          </div>

          <div className="mx-auto flex w-[92%] max-w-[1680px] flex-1 flex-col justify-between py-20 sm:py-24 lg:py-28">
            {/* INTRODUCTION */}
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
              className="my-auto"
            >
              <motion.p
                variants={entrance}
                className="mb-8 font-mono text-xs font-medium tracking-[0.18em] text-accent"
              >
                Get in touch
              </motion.p>

              <motion.h1
                variants={entrance}
                className="max-w-6xl text-[clamp(3.75rem,8vw,8rem)] font-medium leading-[0.94] tracking-[-0.08em] text-foreground"
              >
                Have something
                <br />
                <span className="font-display font-normal italic text-accent">
                  in mind?
                </span>
              </motion.h1>

              <motion.p
                variants={entrance}
                className="mt-10 max-w-2xl text-base leading-8 text-muted sm:mt-12 sm:text-lg sm:leading-9"
              >
                Whether it&apos;s a backend engineering opportunity, a project
                idea or simply a conversation about technology, I&apos;d be glad
                to hear from you.
              </motion.p>
            </motion.div>

            {/* CONTACT HIGHLIGHTS */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35 }}
              className="mt-20 grid grid-cols-1 gap-8 border-y border-border py-8 sm:grid-cols-3 sm:gap-8 sm:py-9 lg:mt-24"
            >
              <div className="flex items-start gap-4">
                <Mail
                  size={19}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-accent"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                    Email
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-2 block text-sm text-foreground transition-colors hover:text-accent"
                  >
                    {site.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin
                  size={19}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-accent"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                    Based in
                  </p>
                  <p className="mt-2 text-sm text-foreground">
                    Hyderabad, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Github
                  size={19}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-accent"
                />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                    Around the web
                  </p>
                  <div className="mt-2 flex items-center gap-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-foreground transition-colors hover:text-accent"
                      >
                        {social.label}
                        <ArrowUpRight size={11} className="ml-1 inline-block" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CONTACT CONTENT */}
        <section className="relative border-y border-border bg-surface/30">
          <div className="mx-auto w-[92%] max-w-[1680px] py-20 sm:py-24 lg:py-28">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(280px,0.7fr)_minmax(0,1.3fr)] lg:gap-8 xl:gap-16">
              {/* CONTACT DETAILS */}
              <motion.aside
                initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="relative flex flex-col justify-between overflow-hidden border border-border bg-surface p-7 sm:p-9 lg:min-h-full"
              >
                <div className="ambient-glow pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full opacity-30" />

                <div className="relative">
                  <p className="eyebrow mb-5">Get in touch</p>

                  <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
                    Let&apos;s start
                    <br />a conversation.
                  </h2>

                  <p className="mt-5 max-w-md text-sm leading-7 text-muted">
                    I&apos;m open to remote PHP/Laravel backend and full-stack
                    opportunities, as well as interesting software projects.
                  </p>

                  <div className="mt-10 space-y-6">
                    <a
                      href={`mailto:${site.email}`}
                      className="group flex items-start gap-4"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-background transition-colors group-hover:border-accent">
                        <Mail size={18} className="text-accent" />
                      </div>

                      <div className="min-w-0 pt-1">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-subtle">
                          Email
                        </p>
                        <p className="mt-1 break-all text-sm text-foreground transition-colors group-hover:text-accent">
                          {site.email}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-background">
                        <MapPin size={18} className="text-accent" />
                      </div>

                      <div className="pt-1">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-subtle">
                          Location
                        </p>
                        <p className="mt-1 text-sm text-foreground">
                          Hyderabad, India
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative mt-14 border-t border-border pt-7">
                  <p className="mb-4 text-[10px] uppercase tracking-[0.16em] text-subtle">
                    Find me elsewhere
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;

                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-border bg-surface/40 px-5 text-xs font-medium tracking-wide text-muted transition-all duration-500 hover:border-accent/60 hover:bg-accent/[0.06] hover:text-accent hover:shadow-[0_0_20px_rgba(181,126,78,0.08)]"
                        >
                          <Icon
                            size={15}
                            className="transition-transform duration-300 group-hover:scale-110"
                          />
                          {social.label}
                          <ArrowUpRight
                            size={12}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </motion.aside>

              {/* CONTACT FORM — SOLAR TRANSMISSION */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.12 }}
                className="relative overflow-hidden border border-border bg-surface"
              >
                {/* FORM HEADER */}
                <div className="relative isolate min-h-[230px] overflow-hidden border-b border-border px-7 py-8 sm:px-10 sm:py-10">
                  {/* AMBIENT SOLAR LIGHT */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-32 -z-10 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(181,126,78,0.13)_0%,rgba(181,126,78,0.045)_42%,transparent_72%)] blur-2xl"
                  />

                  {/* ORBITAL SYSTEM */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 top-1/2 h-[270px] w-[340px] -translate-y-1/2 opacity-80 sm:right-0"
                  >
                    <svg
                      viewBox="0 0 340 270"
                      className="h-full w-full"
                      fill="none"
                    >
                      {/* ORBIT PATHS */}
                      <ellipse
                        cx="190"
                        cy="135"
                        rx="142"
                        ry="65"
                        transform="rotate(-25 190 135)"
                        stroke="rgba(181,138,98,0.32)"
                        strokeWidth="1"
                      />

                      <ellipse
                        cx="190"
                        cy="135"
                        rx="108"
                        ry="112"
                        transform="rotate(35 190 135)"
                        stroke="rgba(181,138,98,0.24)"
                        strokeWidth="1"
                      />

                      <ellipse
                        cx="190"
                        cy="135"
                        rx="150"
                        ry="38"
                        transform="rotate(8 190 135)"
                        stroke="rgba(181,138,98,0.2)"
                        strokeWidth="1"
                        strokeDasharray="3 7"
                      />

                      {/* ORBITAL POINTS */}
                      <circle cx="55" cy="92" r="2.5" fill="#B58A62" />
                      <circle cx="291" cy="89" r="2" fill="#B58A62" />
                      <circle cx="248" cy="230" r="2.5" fill="#B58A62" />
                      <circle cx="111" cy="213" r="1.8" fill="#B58A62" />
                    </svg>

                    {/* CENTRAL SUN */}
                    <div className="absolute left-[56%] top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 sm:h-28 sm:w-28">
                      {/* OUTER CORONA */}
                      <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(181,126,78,0.2)_0%,rgba(181,126,78,0.07)_48%,transparent_72%)] blur-xl" />

                      {/* ATMOSPHERE */}
                      <div className="absolute -inset-2 rounded-full border border-accent/20 bg-[radial-gradient(circle,rgba(181,126,78,0.13),transparent_70%)] shadow-[0_0_35px_rgba(181,126,78,0.12)]" />

                      {/* SUN BODY */}
                      <div className="absolute inset-2 rounded-full border border-accent/40 bg-[radial-gradient(circle_at_35%_30%,#b99570_0%,#79573b_38%,#30231b_75%,#171719_100%)] shadow-[0_0_35px_rgba(181,126,78,0.2)]">
                        <div className="absolute inset-1 rounded-full border border-[#E8C5A0]/20" />
                        <div className="absolute inset-0 rounded-full bg-[linear-gradient(145deg,rgba(255,230,195,0.16),transparent_50%,rgba(0,0,0,0.4))]" />
                      </div>

                      {/* SOLAR HIGHLIGHT */}
                      <div className="absolute left-[27%] top-[23%] h-2 w-2 rounded-full bg-[#F0D0A9]/70 blur-[2px]" />
                    </div>
                  </div>

                  {/* HEADER CONTENT */}
                  <div className="relative z-10 max-w-[330px]">
                    <p className="eyebrow mb-5">Transmit a message</p>

                    <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
                      Let&apos;s start a
                      <br />
                      <span className="italic text-accent">conversation.</span>
                    </h2>

                    <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
                      Have an idea, an opportunity or something interesting to
                      discuss?
                    </p>
                  </div>
                </div>

                {/* FORM BODY */}
                <div className="p-7 sm:p-10">
                  <form onSubmit={handleSubmit} className="space-y-7">
                    {/* NAME + EMAIL */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2.5 block text-xs font-medium text-foreground"
                        >
                          Your name
                          <span className="ml-1 text-accent">*</span>
                        </label>

                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          maxLength={100}
                          autoComplete="name"
                          placeholder="John Doe"
                          className="w-full rounded-lg border border-border bg-background/70 px-4 py-3.5 text-sm text-foreground outline-none transition-all placeholder:text-subtle hover:border-accent/40 focus:border-accent focus:ring-2 focus:ring-accent/10"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2.5 block text-xs font-medium text-foreground"
                        >
                          Email address
                          <span className="ml-1 text-accent">*</span>
                        </label>

                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          maxLength={200}
                          autoComplete="email"
                          placeholder="john@example.com"
                          className="w-full rounded-lg border border-border bg-background/70 px-4 py-3.5 text-sm text-foreground outline-none transition-all placeholder:text-subtle hover:border-accent/40 focus:border-accent focus:ring-2 focus:ring-accent/10"
                        />
                      </div>
                    </div>

                    {/* MESSAGE */}
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-3">
                        <label
                          htmlFor="message"
                          className="block text-xs font-medium text-foreground"
                        >
                          Your message
                          <span className="ml-1 text-accent">*</span>
                        </label>

                        <span className="font-mono text-[10px] tabular-nums text-subtle">
                          {formData.message.length} / 5000
                        </span>
                      </div>

                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        minLength={10}
                        maxLength={5000}
                        rows={6}
                        placeholder="Tell me a little about your opportunity or project..."
                        className="w-full resize-y rounded-lg border border-border bg-background/70 px-4 py-3.5 text-sm leading-7 text-foreground outline-none transition-all placeholder:text-subtle hover:border-accent/40 focus:border-accent focus:ring-2 focus:ring-accent/10"
                      />

                      <p className="mt-2 text-[10px] text-subtle">
                        Please enter at least 10 characters.
                      </p>
                    </div>

                    {/* HONEYPOT */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                    >
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    {/* SUBMIT AREA */}
                    <div className="flex flex-col gap-5 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-[220px] text-[10px] leading-5 text-subtle">
                        Your details will only be used to respond to your
                        message.
                      </p>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group inline-flex h-14 shrink-0 items-center justify-center gap-3 rounded-full border border-accent bg-accent px-7 text-[13px] font-medium tracking-wide text-background shadow-[0_0_20px_rgba(181,126,78,0.08)] transition-all duration-500 hover:border-accent-light hover:bg-accent-light hover:shadow-[0_0_28px_rgba(181,126,78,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Sending message...
                          </>
                        ) : (
                          <>
                            Send message
                            <Send
                              size={16}
                              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <ToastContainer
        position="bottom-right"
        theme="dark"
        autoClose={4000}
        newestOnTop
        closeOnClick
        pauseOnHover
      />
    </Layout>
  );
}
