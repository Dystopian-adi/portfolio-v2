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
  X,
} from "lucide-react";

import Layout from "@/components/layout";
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
        <span className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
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
      <span className="absolute bottom-4 left-5 text-[10px] uppercase tracking-[0.28em] text-muted">
        {project.category}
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
        duration: 0.45,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.06, 0.24),
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      onClick={() => onSelect(project)}
      aria-haspopup="dialog"
      aria-label={`View details for ${project.title}`}
      className="group w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <span className="block overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-300 group-hover:border-accent/50">
        <ProjectImage project={project} />

        <span className="block p-5 sm:p-6">
          <span className="mb-4 flex items-center justify-between gap-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-accent">
              {project.category}
            </span>
            <ArrowUpRight
              size={17}
              className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
            />
          </span>

          <span className="mb-2 block font-display text-2xl text-foreground">
            {project.title}
          </span>

          <span className="mb-5 block text-sm leading-7 text-muted">
            {project.description}
          </span>

          <span className="mb-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-border px-2.5 py-1 text-[10px] tracking-wide text-muted"
              >
                {technology}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="rounded-md border border-border px-2.5 py-1 text-[10px] text-muted">
                +{project.technologies.length - 4}
              </span>
            )}
          </span>

          <span className="block border-t border-border pt-4 text-[10px] uppercase tracking-[0.16em] text-subtle">
            {project.status}
          </span>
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
        <section className="page-container section-spacing pb-12 sm:pb-16">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <p className="eyebrow mb-5">A selection of my work</p>

            <h1 className="font-display text-5xl leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Work &amp; <span className="italic text-accent">projects.</span>
            </h1>

            <p className="muted-text mt-7 max-w-2xl text-base leading-8 sm:text-lg">
              A collection of applications, backend systems and websites
              I&apos;ve contributed to or developed. From production
              applications and business workflows to independent projects built
              from the ground up.
            </p>
          </motion.div>

          {/* CAPABILITIES */}
          <div className="mt-14 grid grid-cols-1 gap-5 border-y border-border py-7 sm:grid-cols-3 sm:gap-8">
            <div className="flex items-center gap-4">
              <Code2 className="shrink-0 text-accent" size={20} />
              <div>
                <p className="text-sm text-foreground">Backend systems</p>
                <p className="mt-1 text-xs text-muted">
                  APIs, business logic &amp; integrations
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Layers3 className="shrink-0 text-accent" size={20} />
              <div>
                <p className="text-sm text-foreground">Product development</p>
                <p className="mt-1 text-xs text-muted">
                  Applications &amp; workflows
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Smartphone className="shrink-0 text-accent" size={20} />
              <div>
                <p className="text-sm text-foreground">Full-stack work</p>
                <p className="mt-1 text-xs text-muted">
                  Web, frontend &amp; mobile
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section className="page-container pb-20 sm:pb-28">
          <div className="mb-9 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">01 / Selected work</p>
              <h2 className="section-heading">Featured projects</h2>
            </div>

            <span className="hidden text-xs tracking-wide text-muted sm:block">
              A closer look at selected work
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </section>

        {/* PROJECT ARCHIVE */}
        <section className="border-t border-border bg-surface/40 py-20 sm:py-28">
          <div className="page-container">
            <div className="mb-9">
              <p className="eyebrow mb-3">02 / More projects</p>
              <h2 className="section-heading">Project archive</h2>
              <p className="muted-text mt-4 max-w-xl text-sm leading-7">
                Other professional contributions, backend projects and websites
                across different technologies and domains.
              </p>
            </div>

            {/* CATEGORY FILTERS */}
            <div
              className="mb-9 flex gap-2 overflow-x-auto pb-2"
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
                    className={`shrink-0 rounded-full border px-4 py-2 text-xs transition-colors duration-200 ${
                      isActive
                        ? "border-accent bg-accent text-background"
                        : "border-border bg-transparent text-muted hover:border-accent/60 hover:text-foreground"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* ARCHIVE GRID */}
            {archiveProjects.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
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
              <p className="border border-dashed border-border py-12 text-center text-sm text-muted">
                No projects in this category.
              </p>
            )}
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="page-container section-spacing">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface px-7 py-12 sm:px-12 sm:py-16">
            <div className="ambient-glow pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full opacity-30" />

            <div className="relative max-w-2xl">
              <p className="eyebrow mb-4">Have something in mind?</p>

              <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
                Let&apos;s build something
                <span className="italic text-accent"> meaningful.</span>
              </h2>

              <p className="muted-text mt-5 max-w-lg text-sm leading-7">
                Interested in working together or discussing a project? I&apos;d
                be happy to hear from you.
              </p>

              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-accent bg-accent px-6 py-3 text-xs font-medium tracking-wide text-background transition-colors hover:bg-accent-light"
              >
                Get in touch
                <ArrowUpRight size={15} />
              </a>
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
          <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-surface p-0 text-foreground sm:max-w-2xl">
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
                          className="rounded-md border border-border px-3 py-2 text-xs text-muted"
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
