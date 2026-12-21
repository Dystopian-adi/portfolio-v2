"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers3,
  Smartphone,
  Mail,
  X,
} from "lucide-react";

import Layout from "@/components/layout";
import PageWorkVisual from "@/components/PageWorkVisual";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ProjectCategory = "Platforms" | "Backend" | "Websites" | "Mobile";

interface ProjectLink {
  label: string;
  url: string;
}

interface Project {
  title: string;
  description: string;
  contribution: string;
  category: ProjectCategory;
  technologies: string[];
  image?: string;
  links?: ProjectLink[];
  featured?: boolean;
  status: string;
}

const projects: Project[] = [
  // FEATURED PROJECTS

  {
    title: "Micro Contributions",
    description:
      "Contributions to a Laravel-based donation management platform supporting one-time and recurring donations, donor accounts, payment processing and administrative workflows.",
    contribution:
      "Contributed across 41 merged Bitbucket pull requests. Worked on recurring payment lifecycle handling, Cashfree payment workflows and webhooks, donor management, admin analytics, WhatsApp notifications, authentication reliability, CAPTCHA protection, database migrations and frontend improvements.",
    category: "Platforms",
    technologies: [
      "PHP",
      "Laravel 8",
      "MySQL",
      "Cashfree",
      "Twilio",
      "JavaScript",
      "jQuery",
    ],
    featured: true,
    status: "Professional · Team contribution",
  },
  {
    title: "Stokes Orchard",
    description:
      "A custom orchard inventory and operations management system covering product packing, barcode-based stock tracking, delivery workflows, weighing, challans and billing.",
    contribution:
      "Original concept and primary developer. Wrote approximately 90% of the code. Developed the application across website and Windows desktop workflows, including barcode generation, delivery scanning, physical weighing-scale integration through Python and PySerial, stock tracking, challans and billing.",
    category: "Platforms",
    technologies: [
      "PHP",
      "MySQL",
      "PDO",
      "JavaScript",
      "jQuery",
      "AG Grid",
      "Python",
      "PySerial",
    ],
    image: "/images/sho.png",
    links: [
      {
        label: "Project website",
        url: "https://stokes.olivetech.com",
      },
    ],
    featured: true,
    status: "Original idea · Independently developed",
  },
  {
    title: "Personal Finance OS",
    description:
      "A private, mobile-first personal finance application for managing transactions, accounts, budgets, recurring bills, savings goals and monthly financial projections.",
    contribution:
      "Designed and developed the application with a Laravel API and React dashboard. Implemented transaction management, monthly budgets, recurring bill management, dashboard summaries, savings goals and contributions. Financial values are stored as integer minor units to avoid floating-point monetary calculations.",
    category: "Platforms",
    technologies: [
      "Laravel",
      "PHP",
      "React",
      "TypeScript",
      "PostgreSQL",
      "TanStack Query",
      "Docker",
    ],
    featured: true,
    status: "Personal project · In progress",
  },

  // BACKEND AND PLATFORM PROJECTS

  {
    title: "Storage Auction",
    description:
      "An existing Yii-based PHP application maintained and modernized through framework ecosystem and dependency updates.",
    contribution:
      "Worked on maintaining the existing application, migrating Composer from version 1 to version 2, updating legacy dependencies and resolving package compatibility issues.",
    category: "Backend",
    technologies: ["PHP", "Yii", "Composer"],
    status: "Professional · Maintenance and modernization",
  },
  {
    title: "Evachan — Moodle Development",
    description:
      "Moodle customization and plugin development extending learning-management and administrative functionality.",
    contribution:
      "Developed custom Moodle plugins covering reports and analytics, student and course management, attendance and activity tracking, payment and enrolment integrations, and additional administrative functionality.",
    category: "Platforms",
    technologies: ["PHP", "Moodle", "Moodle Plugin Development"],
    status: "Professional · Plugin development",
  },
  {
    title: "TaskForge API",
    description:
      "A Dockerized Laravel backend API project focused on practical backend architecture, API development and database-driven application design.",
    contribution:
      "Initialized the Laravel application, configured the Docker environment and PostgreSQL service, installed Sanctum, executed migrations and configured API route registration and JSON response handling.",
    category: "Backend",
    technologies: [
      "PHP 8.5",
      "Laravel",
      "PostgreSQL",
      "Sanctum",
      "Docker",
      "Composer",
    ],
    status: "Personal project · In progress",
  },
  {
    title: "Finance Tracker Backend",
    description:
      "A finance-tracking backend project built with Node.js and Prisma ORM.",
    contribution:
      "The project and its use of Prisma migrations are established. Framework, database, API functionality and implementation details still need further documentation.",
    category: "Backend",
    technologies: ["Node.js", "Prisma"],
    status: "Personal project · Details to be verified",
  },
  {
    title: "Laravel Invoicing & Payments",
    description:
      "An invoicing and payment application built around client management, invoice generation and online payment collection.",
    contribution:
      "Developed a Laravel and React application with invoice-related workflows, PDF generation through DomPDF and Razorpay payment integration. The application also uses a Docker-based development environment.",
    category: "Platforms",
    technologies: [
      "Laravel 13",
      "PHP",
      "React",
      "MySQL",
      "Razorpay",
      "DomPDF",
      "Docker",
    ],
    status: "Personal project · MVP in progress",
  },

  // WEBSITES AND BUSINESS APPLICATIONS

  {
    title: "Vivek Bhatt Properties",
    description:
      "A property consultancy website presenting the business and providing contact and enquiry pathways for prospective buyers, sellers and investors.",
    contribution:
      "Designed and developed the responsive website with business information, contact integrations, WhatsApp access, FAQ content, maps and SEO-related implementation. Deployed on Vercel with a custom domain.",
    category: "Websites",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    links: [
      {
        label: "Visit website",
        url: "https://www.vivekbhattproperties.com/",
      },
    ],
    status: "Website · Completed",
  },
  {
    title: "Pixaloop Solution",
    description:
      "A business website presenting digital solutions and the company’s services.",
    contribution:
      "Worked on website development using PHP, JavaScript and Bootstrap.",
    category: "Websites",
    technologies: ["PHP", "JavaScript", "Bootstrap", "HTML", "CSS"],
    image: "/images/pixa.png",
    links: [
      {
        label: "Visit website",
        url: "https://pixaloopsolution.com",
      },
    ],
    status: "Professional · Website development",
  },
  {
    title: "Riseup Infotech",
    description:
      "A company website built to present the organization and its services.",
    contribution: "Worked on website development using PHP, Laravel and MySQL.",
    category: "Websites",
    technologies: ["PHP", "Laravel", "MySQL"],
    image: "/images/riseup.png",
    links: [
      {
        label: "Visit website",
        url: "https://riseupinfotech.com",
      },
    ],
    status: "Professional · Website development",
  },
  {
    title: "Anicalls",
    description:
      "A recruitment and HR platform supporting recruitment-related application workflows.",
    contribution:
      "Contributed to the application interface and recruitment-related functionality.",
    category: "Platforms",
    technologies: ["PHP", "CodeIgniter", "MySQL"],
    image: "/images/anicalls.png",
    links: [
      {
        label: "Visit website",
        url: "https://anicalls.com",
      },
    ],
    status: "Professional · Application contribution",
  },
  {
    title: "IABB",
    description:
      "A business advisory website presenting services and company information.",
    contribution:
      "Worked on website development and its responsive presentation.",
    category: "Websites",
    technologies: ["PHP", "Bootstrap", "MySQL"],
    image: "/images/iabb.png",
    links: [
      {
        label: "Visit website",
        url: "https://iabb.co.za",
      },
    ],
    status: "Professional · Website development",
  },
  {
    title: "The Politician",
    description:
      "A political news and information portal with English and Telugu editions, providing regional content through related websites.",
    contribution:
      "Worked on the PHP and CodeIgniter-based web platform. The English and Telugu editions are presented together as part of the same project.",
    category: "Platforms",
    technologies: ["PHP", "CodeIgniter", "MySQL"],
    image: "/images/teluguthepolitician.png",
    links: [
      {
        label: "English website",
        url: "https://thepolitician.in",
      },
      {
        label: "Telugu website",
        url: "https://telugu.thepolitician.in",
      },
    ],
    status: "Professional · Web application",
  },
  {
    title: "The Politician Mobile App",
    description:
      "A mobile application associated with The Politician news and information platform.",
    contribution:
      "Contributed to the mobile application’s user interface and navigation.",
    category: "Mobile",
    technologies: ["Flutter", "PHP", "MySQL"],
    image: "/images/politicianApp.png",
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.thepolitician.project&pcampaignid=web_share",
      },
    ],
    status: "Professional · Mobile app contribution",
  },
];

const categories = [
  "All",
  "Platforms",
  "Backend",
  "Websites",
  "Mobile",
] as const;

type CategoryFilter = (typeof categories)[number];

function ProjectImage({ project }: { project: Project }) {
  const initials = project.title
    .split(/[\s—]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  if (project.image) {
    return (
      <span className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-elevated">
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />

        <span className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
      </span>
    );
  }

  return (
    <span className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-surface-elevated">
      <span className="absolute inset-0 bg-grid opacity-40" />

      <span className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />

      <span className="relative font-display text-7xl text-foreground/10 transition-transform duration-700 group-hover:scale-110">
        {initials}
      </span>
    </span>
  );
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      layout
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.07, 0.28),
        ease: "easeOut",
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      onClick={() => onSelect(project)}
      aria-haspopup="dialog"
      aria-label={`View details for ${project.title}`}
      className="group w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      {/* PROJECT PREVIEW */}
      <span className="mb-5 block overflow-hidden border border-border bg-surface-elevated transition-colors duration-500 group-hover:border-accent/40">
        <ProjectImage project={project} />
      </span>

      {/* PROJECT INFORMATION */}
      <span className="block">
        {/* TITLE */}
        <span className="mb-3 flex items-center justify-between gap-3">
          <span className="block font-display text-2xl text-foreground transition-colors duration-300 group-hover:text-accent sm:text-3xl">
            {project.title}
          </span>
          <ArrowUpRight
            size={17}
            className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
          />
        </span>

        {/* DESCRIPTION */}
        <span className="mb-5 block text-sm leading-7 text-muted line-clamp-2">
          {project.description}
        </span>

        {/* TECHNOLOGY PREVIEW */}
        <span className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-4">
          {project.technologies.slice(0, 3).map((technology, techIndex) => (
            <span
              key={technology}
              className="flex items-center gap-3 text-[10px] tracking-wide text-subtle"
            >
              {techIndex > 0 && (
                <span className="h-1 w-1 rounded-full bg-accent/60" />
              )}
              {technology}
            </span>
          ))}

          {project.technologies.length > 3 && (
            <span className="text-[10px] text-accent">
              +{project.technologies.length - 3}
            </span>
          )}
        </span>
      </span>
    </motion.button>
  );
}

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const shouldReduceMotion = useReducedMotion();

  const featuredProjects = projects.filter((project) => project.featured);

  const archiveProjects = useMemo(() => {
    const archive = projects.filter((project) => !project.featured);

    if (selectedCategory === "All") {
      return archive;
    }

    return archive.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <Layout>
      <main className="min-h-screen bg-background">
        {/* PAGE INTRO */}
        <section className="relative isolate flex min-h-[calc(100svh-80px)] flex-col overflow-hidden border-b border-border">
          {/* SUBTLE AMBIENCE */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 -z-10 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(181,126,78,0.08)_0%,rgba(181,126,78,0.025)_42%,transparent_70%)] blur-2xl"
          />
          
          <div className="pointer-events-none absolute -right-[7%] top-[43%] z-0 hidden w-[52%] max-w-[760px] -translate-y-1/2 lg:block">
            <PageWorkVisual shouldReduceMotion={shouldReduceMotion ?? false} />
          </div>

          <div className="relative z-10 mx-auto flex w-[92%] max-w-[1680px] flex-1 flex-col justify-between py-20 sm:py-24 lg:py-28">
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
              className="relative my-auto"
            >
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="mb-8 font-mono text-xs font-medium tracking-[0.18em] text-accent"
              >
                A selection of my work
              </motion.p>

              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.75, ease: "easeOut" }}
                className="max-w-[1400px] text-[clamp(3.75rem,9vw,9rem)] font-medium leading-[0.92] tracking-[-0.085em] text-foreground"
              >
                Work &amp;{" "}
                <span className="font-display font-normal italic text-accent">
                  projects.
                </span>
              </motion.h1>

              {/* DESCRIPTION */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="mt-10 max-w-2xl sm:mt-12"
              >
                <p className="text-base leading-8 text-muted sm:text-lg sm:leading-9">
                  A collection of applications, backend systems and websites
                  I&apos;ve contributed to or developed. From production
                  applications and business workflows to independent projects
                  built from the ground up.
                </p>
              </motion.div>
            </motion.div>

            {/* CAPABILITIES */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45, ease: "easeOut" }}
              className="mt-20 grid grid-cols-1 gap-8 border-y border-border py-8 sm:grid-cols-3 sm:gap-8 sm:py-9 lg:mt-24"
            >
              {/* BACKEND */}
              <div className="flex items-start gap-4">
                <Code2
                  className="mt-1 shrink-0 text-accent"
                  size={20}
                  strokeWidth={1.5}
                />

                <div>
                  <p className="text-sm text-foreground">Backend systems</p>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    APIs, business logic &amp; integrations
                  </p>
                </div>
              </div>

              {/* PRODUCT DEVELOPMENT */}
              <div className="flex items-start gap-4">
                <Layers3
                  className="mt-1 shrink-0 text-accent"
                  size={20}
                  strokeWidth={1.5}
                />

                <div>
                  <p className="text-sm text-foreground">Product development</p>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Applications &amp; workflows
                  </p>
                </div>
              </div>

              {/* FULL STACK */}
              <div className="flex items-start gap-4">
                <Smartphone
                  className="mt-1 shrink-0 text-accent"
                  size={20}
                  strokeWidth={1.5}
                />

                <div>
                  <p className="text-sm text-foreground">Full-stack work</p>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Web, frontend &amp; mobile
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section className="relative border-b border-border">
          <div className="mx-auto w-[92%] max-w-[1680px] py-24 sm:py-28 lg:py-32">
            {/* SECTION INTRO */}
            <div className="mb-14 flex flex-col justify-between gap-6 sm:mb-16 sm:flex-row sm:items-end">
              <div>
                <p className="mb-5 font-mono text-xs font-medium tracking-[0.18em] text-accent">
                  01 / Selected work
                </p>

                <h2 className="text-4xl font-medium tracking-[-0.055em] text-foreground sm:text-5xl lg:text-6xl">
                  Featured{" "}
                  <span className="font-display font-normal italic text-accent">
                    projects.
                  </span>
                </h2>
              </div>

              <p className="max-w-xs text-sm leading-7 text-muted sm:text-right">
                A closer look at selected work.
              </p>
            </div>

            {/* PROJECT GRID */}
            <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3 xl:gap-y-16">
              {featuredProjects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        {/* PROJECT ARCHIVE */}
        <section className="relative border-t border-border bg-surface/30">
          <div className="mx-auto w-[92%] max-w-[1680px] py-24 sm:py-28 lg:py-32">
            {/* SECTION INTRO */}
            <div className="mb-12 max-w-2xl sm:mb-14">
              <p className="mb-5 font-mono text-xs font-medium tracking-[0.18em] text-accent">
                02 / More projects
              </p>

              <h2 className="text-4xl font-medium tracking-[-0.055em] text-foreground sm:text-5xl lg:text-6xl">
                Project{" "}
                <span className="font-display font-normal italic text-accent">
                  archive.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-8 text-muted sm:text-base">
                Other professional contributions, backend projects and websites
                across different technologies and domains.
              </p>
            </div>

            {/* CATEGORY FILTERS */}
            <div
              className="mb-12 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mb-14 sm:gap-x-9"
              role="group"
              aria-label="Filter projects by category"
            >
              {categories.map((category) => {
                const isActive = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`group relative py-2 text-[13px] transition-colors duration-300 ${
                      isActive
                        ? "text-accent"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {category}

                    <span
                      className={`absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition-all duration-300 ${
                        isActive
                          ? "scale-100 opacity-100"
                          : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* ARCHIVE GRID */}
            {archiveProjects.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3 xl:gap-y-16"
              >
                {archiveProjects.map((project, index) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    index={index}
                    onSelect={setSelectedProject}
                  />
                ))}
              </motion.div>
            ) : (
              <p className="border border-dashed border-border py-16 text-center text-sm text-muted">
                No projects in this category.
              </p>
            )}
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="relative overflow-hidden border-t border-border">
          {/* SUBTLE AMBIENCE */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(181,126,78,0.08)_0%,rgba(181,126,78,0.025)_42%,transparent_70%)] blur-2xl"
          />

          <div className="relative mx-auto flex min-h-[480px] w-[92%] max-w-[1680px] flex-col justify-between gap-16 py-24 sm:py-28 lg:min-h-[540px] lg:py-32">
            {/* CLOSING STATEMENT */}
            <div>
              <p className="eyebrow mb-8">What can we create?</p>

              <h2 className="max-w-5xl text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.98] tracking-[-0.07em] text-foreground">
                Good work starts
                <br />
                <span className="font-display font-normal italic text-accent">
                  with a conversation.
                </span>
              </h2>
            </div>

            {/* CLOSING DETAILS */}
            <div className="flex flex-col gap-10 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between lg:pt-10">
              <p className="max-w-xl text-sm leading-8 text-muted sm:text-base">
                Have a project, an interesting problem or an idea worth
                exploring? I&apos;d love to hear about it and see where the
                conversation leads.
              </p>

              {/* ACTIONS */}
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                {/* PRIMARY */}
                <a
                  href="/contact"
                  className="group inline-flex h-14 items-center justify-center gap-3 rounded-full border border-accent bg-accent px-7 text-[13px] font-medium tracking-wide text-background shadow-[0_0_20px_rgba(181,126,78,0.08)] transition-all duration-500 hover:border-accent-light hover:bg-accent-light hover:shadow-[0_0_28px_rgba(181,126,78,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Start a conversation
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                {/* SECONDARY */}
                <a
                  href="mailto:your-email@example.com"
                  className="group inline-flex h-14 items-center justify-center gap-3 rounded-full border border-border bg-transparent px-7 text-[13px] font-medium tracking-wide text-foreground transition-all duration-500 hover:border-accent/60 hover:bg-accent/[0.05] hover:shadow-[0_0_22px_rgba(181,126,78,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Email me
                  <Mail
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECT DETAIL DIALOG */}
        <Dialog
          open={!!selectedProject}
          onOpenChange={(open) => {
            if (!open) setSelectedProject(null);
          }}
        >
          <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-surface p-0 text-foreground sm:max-w-3xl">
            {selectedProject && (
              <>
                <div className="relative">
                  <ProjectImage project={selectedProject} />

                  <DialogClose className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-background/80 p-2 text-foreground backdrop-blur transition-colors hover:bg-background">
                    <X size={17} />
                    <span className="sr-only">Close project details</span>
                  </DialogClose>
                </div>

                <div className="p-6 sm:p-9">
                  <DialogHeader className="text-left">
                    <p className="eyebrow mb-3">{selectedProject.category}</p>

                    <DialogTitle className="font-display text-3xl text-foreground sm:text-4xl">
                      {selectedProject.title}
                    </DialogTitle>

                    <DialogDescription className="pt-3 text-sm leading-7 text-muted">
                      {selectedProject.description}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="mt-8">
                    <h3 className="mb-3 text-xs uppercase tracking-[0.18em] text-accent">
                      My contribution
                    </h3>

                    <p className="text-sm leading-8 text-muted">
                      {selectedProject.contribution}
                    </p>
                  </div>

                  <div className="mt-8">
                    <h3 className="mb-4 text-xs uppercase tracking-[0.18em] text-accent">
                      Technologies
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="border border-border px-3 py-2 text-xs text-muted"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                    <span className="text-[10px] uppercase tracking-[0.15em] text-subtle">
                      {selectedProject.status}
                    </span>

                    {selectedProject.links &&
                      selectedProject.links.length > 0 && (
                        <div className="flex flex-wrap gap-4">
                          {selectedProject.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-xs text-accent transition-colors hover:text-accent-light"
                            >
                              {link.label}
                              <ExternalLink size={13} />
                            </a>
                          ))}
                        </div>
                      )}
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </Layout>
  );
}
