import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles, Check } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Projects & Pricing | ${siteConfig.name}`,
  description:
    "Explore StillAxis project concepts, honest build statuses, and transparent starting-from pricing.",
};

type DemoStatus = "Working Demo" | "In Development" | "Planned";

interface ProjectConcept {
  id: string;
  title: string;
  status: DemoStatus;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  demoHref?: string;
}

const statusBadgeStyles: Record<DemoStatus, string> = {
  "Working Demo": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "In Development": "bg-amber-50 text-amber-700 border-amber-200",
  Planned: "bg-slate-100 text-slate-600 border-slate-200",
};

const projectConcepts: ProjectConcept[] = [
  {
    id: "proj-01",
    title: "Coaching-style AI Assistant Demo",
    status: "Working Demo",
    problem:
      "Visitors and prospective students often leave websites when common syllabus, batch timing, or course questions go unanswered after hours.",
    solution:
      "A guided AI assistant concept designed to answer structured questions, share course or service details, capture inquiries, and hand off complex queries to a human.",
    features: [
      "FAQ & program/service info responses",
      "Guided inquiry capture flow",
      "Human handover escalation path",
      "Marathi & Hindi support (In Development)",
    ],
    tech: ["Next.js", "TypeScript", "LLM APIs", "Tailwind CSS"],
    demoHref: "/demo/chatbot",
  },
  {
    id: "proj-crm",
    title: "Inquiry & CRM Pipeline Demo",
    status: "Working Demo",
    problem:
      "Inquiries arrive from the website, WhatsApp and Instagram, and without one pipeline some leads are simply forgotten.",
    solution:
      "An interactive lead pipeline demo: capture an inquiry, drag leads through stages, preview follow-up messages and watch conversion numbers update. Uses sample data only; nothing is saved or sent.",
    features: [
      "Drag-and-drop pipeline stages",
      "Lead capture form with validation",
      "Follow-up message preview",
      "Live conversion and follow-up stats",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    demoHref: "/demo/crm",
  },
  {
    id: "proj-store",
    title: "Online Perfume Store (E-commerce)",
    status: "Working Demo",
    problem:
      "Small product businesses sell through Instagram DMs and WhatsApp, so orders, stock and payments are tracked by hand.",
    solution:
      "A full-stack online store with product catalogue, cart, order placement and an admin panel for products, stock and order status.",
    features: [
      "Cart & checkout (COD or UPI via WhatsApp)",
      "Server-side price & stock validation",
      "Admin panel for products & orders",
      "Mobile-first design, all-India delivery",
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "Netlify"],
    demoHref: "https://smlegacystore.netlify.app",
  },
  {
    id: "proj-3d",
    title: "3D Product Experience",
    status: "In Development",
    problem:
      "Flat product photos make small brands look the same as everyone else online.",
    solution:
      "An interactive 3D showcase concept where visitors rotate and explore a product with smooth motion.",
    features: [
      "Rotatable 3D product model",
      "Smooth scroll & motion effects",
      "Mobile-friendly rendering",
      "Embeddable in any store page",
    ],
    tech: ["Three.js", "React", "Next.js"],
  },
  {
    id: "proj-02",
    title: "Inquiry Automation Workflow",
    status: "In Development",
    problem:
      "Manual copying of form submissions into spreadsheets and delayed follow-up emails slow down response times.",
    solution:
      "An automated workflow blueprint that captures incoming inquiries, logs them into Google Sheets or a database, and triggers structured email alerts and follow-ups.",
    features: [
      "Form-to-spreadsheet/database sync",
      "Automated confirmation & team alerts",
      "Follow-up reminder sequence",
      "Webhook & API integration",
    ],
    tech: ["n8n", "Webhooks", "Google Sheets", "Resend"],
  },
  {
    id: "proj-03",
    title: "Power BI Business Dashboard",
    status: "In Development",
    problem:
      "Scattered sales and inquiry spreadsheets make it hard to spot trends, conversion drop-offs, or monthly performance at a glance.",
    solution:
      "An interactive reporting dashboard concept that consolidates operational metrics into clean visual charts and KPI summaries.",
    features: [
      "Sales & inquiry trend views",
      "Category & period filtering",
      "Clean KPI summary cards",
      "Spreadsheet & SQL data connection",
    ],
    tech: ["Power BI", "Excel", "SQL", "DAX"],
  },
  {
    id: "proj-04",
    title: "Business Website Demo",
    status: "In Development",
    problem:
      "Outdated or slow websites fail to communicate value clearly or convert visitors into actionable leads.",
    solution:
      "A fast, mobile-first business website architecture with clear service sections, structured navigation, and direct quote/inquiry paths.",
    features: [
      "Responsive layout & clean typography",
      "Service & capability showcases",
      "Quote / inquiry form routing",
      "SEO-friendly metadata structure",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "proj-05",
    title: "CRM Demo",
    status: "In Development",
    problem:
      "Tracking leads, follow-up dates, and inquiry stages across chat threads and sheets easily becomes fragmented.",
    solution:
      "A focused lead and inquiry tracking workspace concept covering pipeline stages, follow-up notes, and status visibility.",
    features: [
      "Lead status & stage tracking",
      "Follow-up scheduling & notes",
      "Inquiry pipeline overview",
      "Structured dashboard views",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Supabase"],
  },
];

const startingPrices = [
  {
    name: "AI Chatbot",
    price: "₹2,999",
    summary: "Starting from for a foundational website assistant & FAQ flow.",
  },
  {
    name: "Business Automation",
    price: "₹2,499",
    summary: "Starting from for core form, sheet, email, or booking workflows.",
  },
  {
    name: "Business Website",
    price: "₹4,999",
    summary: "Starting from for a clean, responsive business site or landing page.",
  },
  {
    name: "Power BI Dashboard",
    price: "₹2,499",
    summary: "Starting from for structured reporting & visual KPI views.",
  },
  {
    name: "CRM (In Development)",
    price: "₹3,999",
    summary: "Starting from for lead tracking & follow-up pipeline setup.",
  },
];

const packages = [
  {
    tier: "Starter",
    desc: "Ideal for a single focused workflow, starter website, basic assistant, or clean report.",
    points: [
      "Single core capability setup",
      "Clear scope & standard testing",
      "Direct handover & walkthrough",
    ],
  },
  {
    tier: "Standard",
    desc: "Suited for connected multi-step automation, multi-section websites, or custom dashboards.",
    points: [
      "Connected tools & data sources",
      "Custom workflow & UI refinements",
      "Structured QA before launch",
    ],
  },
  {
    tier: "Custom",
    desc: "Tailored builds combining web apps, AI assistants, automation pipelines, and data views.",
    points: [
      "Architecture scoped to requirements",
      "API & database integrations",
      "Optional ongoing support",
    ],
  },
];

export default function ProjectsPage() {
  return (
    <div className="bg-white py-20 text-[#0A192F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Solution Demos &amp; Concepts
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Projects &amp; Reference Demos
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            These items are internal demos and solution concepts—not client
            case studies or fabricated results. Each item shows its honest
            current status so you know exactly what is ready or in progress.
          </p>
        </div>

        {/* 5 Project Concepts */}
        <section className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projectConcepts.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <Layers className="h-3.5 w-3.5 text-blue-600" />
                    Demo Concept
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusBadgeStyles[item.status]}`}
                  >
                    {item.status}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-bold text-[#0A192F]">
                  {item.title}
                </h2>

                <div className="mt-4 space-y-3 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Problem
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-600">
                      {item.problem}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Solution
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-600">
                      {item.solution}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                  {item.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {item.demoHref && (
                  <Link
                    href={item.demoHref}
                    {...(item.demoHref.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-110"
                  >
                    Try the live demo <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <Link
                  href="/start-a-project"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-violet-600"
                >
                  Get a Quote <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/services"
                  className="text-xs font-semibold text-slate-600 hover:text-[#0A192F]"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          ))}
        </section>

        {/* Starting From Pricing */}
        <section id="pricing" className="mt-24 border-t border-slate-100 pt-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-violet-600">
              <Sparkles className="h-3.5 w-3.5" />
              Transparent Starting Rates
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Starting From Pricing
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Base starting points for common builds alongside flexible Starter,
              Standard, and Custom scope tiers.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {startingPrices.map((item) => (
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
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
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

          {/* Starter / Standard / Custom Tiers */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.tier}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-[#0A192F]">{pkg.tier}</h3>
                <p className="mt-2 text-sm text-slate-600">{pkg.desc}</p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {pkg.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-8 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-xs leading-relaxed text-slate-600">
            Final pricing depends on project requirements, integrations, hosting
            and third-party service costs.
          </p>
        </section>
      </div>
    </div>
  );
}