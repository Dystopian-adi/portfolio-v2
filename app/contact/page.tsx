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
import "react-toastify/dist/ReactToastify.css";

import Layout from "@/components/layout";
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
        <section className="page-container pb-12 pt-16 sm:pb-16 sm:pt-24">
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
            <motion.p variants={entrance} className="eyebrow mb-5">
              Contact
            </motion.p>

            <motion.h1
              variants={entrance}
              className="max-w-4xl font-display text-5xl leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            >
              Have something
              <br />
              <span className="italic text-accent">in mind?</span>
            </motion.h1>

            <motion.p
              variants={entrance}
              className="muted-text mt-7 max-w-xl text-base leading-8 sm:text-lg"
            >
              Whether it&apos;s a backend engineering opportunity, a project
              idea or simply a conversation about technology, I&apos;d be glad
              to hear from you.
            </motion.p>
          </motion.div>
        </section>

        {/* CONTACT CONTENT */}
        <section className="page-container pb-24 sm:pb-32">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
            {/* CONTACT DETAILS */}
            <motion.aside
              initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-7 sm:p-9"
            >
              <div className="ambient-glow pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full opacity-30" />

              <div className="relative">
                <p className="eyebrow mb-5">Get in touch</p>

                <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
                  Let&apos;s start
                  <br />a conversation.
                </h2>

                <p className="mt-5 text-sm leading-7 text-muted">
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

                    <ArrowUpRight
                      size={15}
                      className="ml-auto mt-2 shrink-0 text-subtle transition-colors group-hover:text-accent"
                    />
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
                        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                      >
                        <Icon size={15} />
                        {social.label}
                        <ArrowUpRight size={12} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.aside>

            {/* CONTACT FORM */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="rounded-2xl border border-border bg-surface p-7 sm:p-9"
            >
              <div className="mb-8">
                <p className="eyebrow mb-3">Send a message</p>

                <h2 className="font-display text-2xl text-foreground sm:text-3xl">
                  Tell me what you&apos;re working on.
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Fill in the details below and I&apos;ll get back to you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* NAME */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-medium text-foreground"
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
                    className="w-full rounded-lg border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-all placeholder:text-subtle focus:border-accent focus:ring-1 focus:ring-accent/30"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium text-foreground"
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
                    className="w-full rounded-lg border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-all placeholder:text-subtle focus:border-accent focus:ring-1 focus:ring-accent/30"
                  />
                </div>

                {/* MESSAGE */}
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-foreground"
                    >
                      Your message
                      <span className="ml-1 text-accent">*</span>
                    </label>

                    <span className="text-[10px] tabular-nums text-subtle">
                      {formData.message.length}/5000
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
                    className="w-full resize-y rounded-lg border border-border bg-background px-4 py-3.5 text-sm leading-7 text-foreground outline-none transition-all placeholder:text-subtle focus:border-accent focus:ring-1 focus:ring-accent/30"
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

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-accent bg-accent px-6 py-4 text-xs font-semibold tracking-wide text-background transition-all hover:bg-accent-light disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending message...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send message
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </button>

                <p className="text-center text-[10px] leading-5 text-subtle">
                  Your details will only be used to respond to your message.
                </p>
              </form>
            </motion.div>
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
