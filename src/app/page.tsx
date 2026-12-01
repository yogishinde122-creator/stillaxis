"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  Globe,
  Workflow,
  Bot,
  BarChart3,
  Sparkles,
  Compass,
  Layers,
  ShieldCheck,
  Users,
  CheckCircle2,
  Code2,
  MessageSquare,
  LifeBuoy,
  Kanban,
  Check,
  FolderOpen,
} from "lucide-react";
import { departments, getServicesByDepartment } from "@/config/services";
import type { DepartmentIconName, ServiceStatus } from "@/types/agency";

const iconMap: Record<DepartmentIconName, React.ElementType> = {
  Globe,
  Workflow,
  Bot,
  BarChart3,
  Sparkles,
  Compass,
  Layers,
};

const statusStyles: Record<ServiceStatus, string> = {
  AVAILABLE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "IN DEVELOPMENT": "bg-amber-50 text-amber-700 border-amber-200",
  "COMING SOON": "bg-slate-100 text-slate-600 border-slate-200",
};

type DemoBadgeStatus = "Working Demo" | "In Development" | "Planned";

const demoStatusStyles: Record<DemoBadgeStatus, string> = {
  "Working Demo": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "In Development": "bg-amber-50 text-amber-700 border-amber-200",
  Planned: "bg-slate-100 text-slate-600 border-slate-200",
};

interface CoreServiceCard {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  status: ServiceStatus;
  statusNote?: string;
  features: string[];
  learnMoreHref: string;
}

const coreServices: CoreServiceCard[] = [
  {
    id: "core-01",
    title: "AI Chatbots & Intelligent Assistants",
    description:
      "We develop conversational assistants that answer visitor questions, share service information, capture inquiries, and hand off complex requests smoothly.",
    icon: Bot,
    status: "AVAILABLE",
    statusNote: "Marathi & Hindi support in development",
    features: [
      "Website AI Chatbots & FAQ Automation",
      "Guided Service Information & Inquiry Assistance",
      "24/7 Lead Collection & Human Handover",
      "Marathi & Hindi Assistants (In Development)",
    ],
    learnMoreHref: "/services/ai-chatbots-agents",
  },
  {
    id: "core-02",
    title: "AI & Business Workflow Automation",
    description:
      "We build and automate operational workflows that connect your forms, spreadsheets, emails, and booking steps into reliable systems.",
    icon: Workflow,
    status: "AVAILABLE",
    features: [
      "Inquiry & Lead Follow-Up Automation",
      "Google Sheets & Automated Email Workflows",
      "Appointment & Booking Scheduling Flows",
      "n8n & Custom API Integrations",
    ],
    learnMoreHref: "/services/ai-automation",
  },
  {
    id: "core-03",
    title: "Website & Web Application Development",
    description:
      "We design and develop fast, responsive websites and custom web applications that build credibility and convert visitors into inquiries.",
    icon: Globe,
    status: "AVAILABLE",
    features: [
      "Business & Lead-Generation Websites",
      "High-Conversion Landing Pages & E-commerce",
      "Custom Web Applications & Portals",
      "Modern Frontend & API Integrations",
    ],
    learnMoreHref: "/services/ai-web-development",
  },
  {
    id: "core-04",
    title: "Data Analytics & Business Intelligence",
    description:
      "We develop Power BI dashboards, structured reports, and sales tracking views from your spreadsheets and operational data.",
    icon: BarChart3,
    status: "AVAILABLE",
    features: [
      "Interactive Power BI & Excel Dashboards",
      "Sales, Revenue & Lead Funnel Analysis",
      "Automated Business & KPI Reporting",
      "Data Cleaning & Structured Visualization",
    ],
    learnMoreHref: "/services/ai-data-analytics",
  },
  {
    id: "core-05",
    title: "CRM & Lead Management",
    description:
      "We are developing a lead and inquiry management solution to organize customer inquiries, track lead stages, and keep follow-ups structured.",
    icon: Kanban,
    status: "IN DEVELOPMENT",
    features: [
      "Centralized Lead & Inquiry Tracking",
      "Structured Follow-Up Workflows",
      "Sales Pipeline & Status Management",
      "Operational & Customer Dashboards",
    ],
    learnMoreHref: "/services/ai-web-development/custom-crm-erp-development",
  },
];

const homepageProjectConcepts: Array<{
  title: string;
  status: DemoBadgeStatus;
  summary: string;
  tech: string;
  href?: string;
}> = [
  {
    title: "Coaching-style AI Assistant Demo",
    status: "Working Demo",
    summary:
      "Answers common course/service questions, captures inquiries, and supports smooth human handover (Marathi/Hindi in development).",
    tech: "Next.js • TypeScript • LLM APIs",
    href: "/demo/chatbot",
  },
  {
    title: "Inquiry & CRM Pipeline Demo",
    status: "Working Demo",
    summary:
      "Interactive lead pipeline: capture inquiries, move leads through stages and preview follow-ups (sample data only).",
    tech: "Next.js • TypeScript • Tailwind CSS",
    href: "/demo/crm",
  },
  {
    title: "Inquiry Automation Workflow",
    status: "In Development",
    summary:
      "Connects incoming inquiries with spreadsheets, email notifications, and structured follow-up triggers.",
    tech: "n8n • Webhooks • Sheets • Resend",
  },
  {
    title: "Power BI Business Dashboard",
    status: "In Development",
    summary:
      "Turns sales, inquiry, and operational spreadsheets into clean visual charts and KPI summaries.",
    tech: "Power BI • Excel • SQL",
  },
  {
    title: "Business Website Demo",
    status: "In Development",
    summary:
      "Responsive business website architecture with clear service sections and inquiry conversion flows.",
    tech: "Next.js • React • Tailwind CSS",
  },
  {
    title: "CRM Demo",
    status: "In Development",
    summary:
      "Lead tracking, follow-up stages, and pipeline overview concept currently in active development.",
    tech: "Next.js • PostgreSQL • Supabase",
  },
];

const startingFromItems = [
  { name: "AI Chatbot", price: "₹2,999" },
  { name: "Business Automation", price: "₹2,499" },
  { name: "Business Website", price: "₹4,999" },
  { name: "Power BI Dashboard", price: "₹2,499" },
  { name: "CRM (In Development)", price: "₹3,999" },
];

const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "PostgreSQL",
  "Supabase",
  "OpenAI",
  "Gemini",
  "Claude",
  "n8n",
  "Power BI",
  "Vercel",
];

const processSteps = [
  {
    step: "01",
    title: "Understand Business Requirements",
    desc: "We study your operational bottlenecks, goals, and existing workflows before recommending any technology.",
  },
  {
    step: "02",
    title: "Strategy & Solution Planning",
    desc: "We define a clear architecture, database structure, timeline, and practical scope aligned with your budget.",
  },
  {
    step: "03",
    title: "Custom Development & Engineering",
    desc: "We develop your websites, workflows, assistants, and dashboards directly using clean code, databases, and automation tools.",
  },
  {
    step: "04",
    title: "Human Testing & Quality Assurance",
    desc: "Every workflow, screen, and response is tested and reviewed carefully for accuracy, reliability, and usability.",
  },
  {
    step: "05",
    title: "Deployment & Integration",
    desc: "We launch your solution reliably on cloud hosting and connect it with your existing operational tools.",
  },
  {
    step: "06",
    title: "Ongoing Management & Support",
    desc: "We maintain system stability, refine workflows as needs evolve, and provide direct technical support.",
  },
];

const whyChooseUs = [
  {
    title: "Business-Focused Solutions",
    desc: "Every system we build is designed to simplify real operations and support practical growth without unnecessary complexity.",
    icon: CheckCircle2,
  },
  {
    title: "Hands-On Custom Development",
    desc: "We develop and customize your websites, automations, dashboards, and tools directly to fit your business needs.",
    icon: Code2,
  },
  {
    title: "Human Quality Control",
    desc: "We thoroughly test logic, data handling, and user flows ourselves before your solution goes live.",
    icon: Users,
  },
  {
    title: "Tailored Architecture",
    desc: "Solutions are built around your actual workflows rather than forcing your team into rigid templates.",
    icon: Layers,
  },
  {
    title: "Transparent Communication",
    desc: "Honest timelines, clear deliverables, and direct communication at every stage of your project.",
    icon: MessageSquare,
  },
  {
    title: "Scalable Stack & Support",
    desc: "Built with Next.js, Supabase, n8n, and Power BI with dependable ongoing support.",
    icon: LifeBuoy,
  },
];

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <div className="relative overflow-hidden bg-white text-[#0A192F]">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-blue-600 via-violet-600 to-blue-500"
      />

      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 via-white to-white py-24 sm:py-32">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-700 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-600" />
            Build. Automate. Grow.
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-[#0A192F] sm:text-5xl lg:text-6xl"
          >
            We Build Intelligent Digital Solutions That{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              Move Businesses Forward.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600"
          >
            From intelligent chatbots and business automation to modern websites
            and data-driven solutions, StillAxis develops practical systems that
            simplify operations and support business growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/start-a-project"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-700"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-8 py-3.5 text-sm font-semibold text-[#0A192F] transition-all hover:border-blue-300 hover:bg-slate-50"
            >
              Explore Our Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: TECHNOLOGY MARQUEE */}
      <section className="overflow-hidden border-b border-slate-100 bg-slate-50/70 py-5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max whitespace-nowrap"
        >
          {[...techStack, ...techStack].map((tech, index) => (
            <span
              key={index}
              className="inline-flex shrink-0 items-center gap-2.5 pr-12 text-sm font-semibold tracking-wide text-slate-500"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              {tech}
            </span>
          ))}
        </motion.div>
      </section>

      {/* SECTION 3: OUR CORE SERVICES (5 FINALIZED SERVICES) */}
      <section id="core-services" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Focused Capabilities
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Our Core Services
            </h2>
            <p className="mt-3 text-slate-600">
              Practical digital solutions we develop to simplify operations,
              improve customer engagement, and support business growth.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {coreServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyles[service.status]}`}
                      >
                        {service.status}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#0A192F]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    {service.statusNote && (
                      <p className="mt-2 text-xs font-medium text-amber-700">
                        Note: {service.statusNote}
                      </p>
                    )}

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs font-medium text-slate-700"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <Link
                      href={service.learnMoreHref}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 transition-colors hover:text-blue-600"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/start-a-project"
                      className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      Get a Quote
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: ALL SERVICES (7 DEPARTMENTS / 52 CAPABILITIES) */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
                Complete Service Catalogue
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
                All Services Across 7 Departments
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Explore our full catalogue of 52 web, software, automation,
                assistant, and data services organized by department.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-blue-600 transition-colors hover:border-blue-300 hover:text-violet-600"
            >
              View All 52 Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept) => {
              const Icon = iconMap[dept.iconName];
              const count = getServicesByDepartment(dept.slug).length;
              return (
                <div
                  key={dept.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        {count} Services
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0A192F]">
                      {dept.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {dept.shortDescription}
                    </p>
                  </div>

                  <Link
                    href={`/services/${dept.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-violet-600"
                  >
                    Explore Department
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: HOW WE WORK */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
              Our Process
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              How We Work
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="text-2xl font-extrabold text-blue-600/30">
                  {item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#0A192F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: PROJECT CONCEPTS & DEMOS */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-600">
                <FolderOpen className="h-3.5 w-3.5" />
                Demos &amp; Solution Concepts
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
                Projects &amp; Demos
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Internal demos and concept builds we develop with honest status
                labels—not client case studies or fabricated metrics.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-violet-600"
            >
              View All Concepts &amp; Pricing <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {homepageProjectConcepts.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${demoStatusStyles[item.status]}`}
                  >
                    {item.status}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#0A192F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <p className="text-xs font-medium text-slate-500">{item.tech}</p>
                  {item.href && (
                    <Link
                      href={item.href}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-violet-600"
                    >
                      Try the live demo <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: STARTING FROM PRICING */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
                Transparent Base Estimates
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
                Starting From Pricing
              </h2>
            </div>
            <Link
              href="/projects#pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-violet-600"
            >
              See Package Tiers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {startingFromItems.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Starting From
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-[#0A192F]">
                    {item.price}
                  </p>
                  <h3 className="mt-2 text-sm font-bold text-[#0A192F]">
                    {item.name}
                  </h3>
                </div>
                <Link
                  href="/start-a-project"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-violet-600"
                >
                  Get a Quote <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-xs text-slate-600">
            Final pricing depends on project requirements, integrations, hosting
            and third-party service costs.
          </p>
        </div>
      </section>

      {/* SECTION 8: WHY CHOOSE US */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
              Our Advantage
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Why Choose StillAxis
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0A192F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0A192F] px-8 py-16 text-center text-white shadow-xl sm:px-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-violet-600/30 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-300">
                <ShieldCheck className="h-4 w-4" />
                Build. Automate. Grow.
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Simplify Operations and Grow?
              </h2>
              <p className="mt-4 text-base text-slate-300">
                Tell us what you want to build or automate, and we will map out
                a practical solution tailored to your workflow.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/start-a-project"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-transparent px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-slate-400"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}