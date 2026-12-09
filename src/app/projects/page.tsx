import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers, Sparkles, Check } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Projects & Demos | ${siteConfig.name}`,
  description:
    "Explore StillAxis project concepts, live demos and honest build statuses.",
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
    id: "proj-02",
    title: "Inquiry Automation Workflow",
    status: "Working Demo",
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
    demoHref: "/demo/automation",
  },
  {
    id: "proj-03",
    title: "Business Dashboard",
    status: "Working Demo",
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
    demoHref: "/demo/dashboard",
  },
  {
    id: "proj-04",
    title: "Business Website Demo",
    status: "Working Demo",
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
    demoHref: "/demo/website",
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
      </div>
    </div>
  );
}