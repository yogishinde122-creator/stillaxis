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
  FolderOpen,
} from "lucide-react";
import Hero from "@/components/hero/Hero";
import CoreServices from "@/components/home/CoreServices";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import { FadeIn } from "@/components/ui/Motion";
import { departments, getServicesByDepartment } from "@/config/services";
import type { DepartmentIconName } from "@/types/agency";

const iconMap: Record<DepartmentIconName, React.ElementType> = {
  Globe,
  Workflow,
  Bot,
  BarChart3,
  Sparkles,
  Compass,
  Layers,
};

type DemoBadgeStatus = "Working Demo" | "In Development" | "Planned";

const demoStatusStyles: Record<DemoBadgeStatus, string> = {
  "Working Demo": "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
  "In Development": "bg-amber-400/10 text-amber-300 border-amber-400/30",
  Planned: "bg-white/10 text-slate-400 border-white/10",
};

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
    <div className="relative overflow-hidden bg-[#05070D] text-slate-100">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-blue-600 via-violet-600 to-blue-500"
      />

      {/* SECTION 1: HERO (3D) */}
      <Hero />

      {/* SECTION 2: TECHNOLOGY MARQUEE */}
      <section className="overflow-hidden border-b border-white/5 bg-[#080D1A] py-5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max whitespace-nowrap"
        >
          {[...techStack, ...techStack].map((tech, index) => (
            <span
              key={index}
              className="inline-flex shrink-0 items-center gap-2.5 pr-12 text-sm font-semibold tracking-wide text-slate-400"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              {tech}
            </span>
          ))}
        </motion.div>
      </section>

      {/* SECTION 3: OUR CORE SERVICES (5 FINALIZED SERVICES) */}
      <CoreServices />

      {/* SECTION 4: ALL SERVICES (7 DEPARTMENTS / 52 CAPABILITIES) */}
      <section className="border-y border-white/5 bg-[#080D1A] py-24">
        <FadeIn className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                Complete Service Catalogue
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                All Services Across 7 Departments
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Explore our full catalogue of 52 web, software, automation,
                assistant, and data services organized by department.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-sky-300 transition-colors hover:border-sky-300/50 hover:text-indigo-300"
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
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-sm transition-all hover:border-sky-300/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300 transition-colors group-hover:bg-sky-500 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-400">
                        {count} Services
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">
                      {dept.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {dept.shortDescription}
                    </p>
                  </div>

                  <Link
                    href={`/services/${dept.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition-colors hover:text-indigo-300"
                  >
                    Explore Department
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </section>

      {/* SECTION 5: HOW WE WORK */}
      <ProcessTimeline />

      {/* SECTION 6: PROJECT CONCEPTS & DEMOS */}
      <section className="border-y border-white/5 bg-[#080D1A] py-24">
        <FadeIn className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-sky-300">
                <FolderOpen className="h-3.5 w-3.5" />
                Demos &amp; Solution Concepts
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Projects &amp; Demos
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Internal demos and concept builds we develop with honest status
                labels—not client case studies or fabricated metrics.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-indigo-300"
            >
              View All Concepts &amp; Pricing <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {homepageProjectConcepts.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-sm"
              >
                <div>
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${demoStatusStyles[item.status]}`}
                  >
                    {item.status}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-4 border-t border-white/5 pt-3">
                  <p className="text-xs font-medium text-slate-400">{item.tech}</p>
                  {item.href && (
                    <Link
                      href={item.href}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-indigo-300"
                    >
                      Try the live demo <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* SECTION 7: STARTING FROM PRICING */}
      <section className="bg-[#05070D] py-24">
        <FadeIn className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                Transparent Base Estimates
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Starting From Pricing
              </h2>
            </div>
            <Link
              href="/projects#pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 hover:text-indigo-300"
            >
              See Package Tiers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {startingFromItems.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04]/[0.03] p-6"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Starting From
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-white">
                    {item.price}
                  </p>
                  <h3 className="mt-2 text-sm font-bold text-white">
                    {item.name}
                  </h3>
                </div>
                <Link
                  href="/start-a-project"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-indigo-300"
                >
                  Get a Quote <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-6 rounded-xl border border-white/10 bg-white/[0.04]/[0.04] px-5 py-3.5 text-xs text-slate-400">
            Final pricing depends on project requirements, integrations, hosting
            and third-party service costs.
          </p>
        </FadeIn>
      </section>

      {/* SECTION 8: WHY CHOOSE US */}
      <section className="border-t border-white/5 bg-[#080D1A] py-24">
        <FadeIn className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
              Our Advantage
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Why Choose StillAxis
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-sm"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </section>

      {/* SECTION 9: FINAL CTA */}
      <section className="bg-[#05070D] py-20">
        <FadeIn className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0A1020] to-[#0B1430] px-8 py-16 text-center text-white shadow-xl sm:px-16">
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
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-sky-400/100"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-slate-400"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}