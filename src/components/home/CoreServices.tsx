"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, BarChart3, Bot, Check, Globe, Kanban, Sparkles, Workflow } from "lucide-react";
import type { ServiceStatus } from "@/types/agency";

interface Accent {
  glow: string; // rgba glare colour
  text: string;
  chip: string;
  border: string;
  bar: string;
}

interface CoreService {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  status: ServiceStatus;
  statusNote?: string;
  features: string[];
  learnMoreHref: string;
  accent: Accent;
  visual: "chat" | "flow" | "browser" | "chart" | "kanban" | "nodes";
  span: string;
}

const coreServices: CoreService[] = [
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
    accent: {
      glow: "rgba(56,189,248,0.22)",
      text: "text-sky-300",
      chip: "bg-sky-400/10",
      border: "hover:border-sky-300/40",
      bar: "bg-sky-400/70",
    },
    visual: "chat",
    span: "lg:col-span-2",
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
    accent: {
      glow: "rgba(129,140,248,0.24)",
      text: "text-indigo-300",
      chip: "bg-indigo-400/10",
      border: "hover:border-indigo-300/40",
      bar: "bg-indigo-400/70",
    },
    visual: "flow",
    span: "lg:col-span-2",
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
    accent: {
      glow: "rgba(34,211,238,0.2)",
      text: "text-cyan-300",
      chip: "bg-cyan-400/10",
      border: "hover:border-cyan-300/40",
      bar: "bg-cyan-400/70",
    },
    visual: "browser",
    span: "lg:col-span-2",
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
    accent: {
      glow: "rgba(52,211,153,0.2)",
      text: "text-emerald-300",
      chip: "bg-emerald-400/10",
      border: "hover:border-emerald-300/40",
      bar: "bg-emerald-400/70",
    },
    visual: "chart",
    span: "lg:col-span-2",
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
    accent: {
      glow: "rgba(251,191,36,0.18)",
      text: "text-amber-300",
      chip: "bg-amber-400/10",
      border: "hover:border-amber-300/40",
      bar: "bg-amber-400/70",
    },
    visual: "kanban",
    span: "lg:col-span-2",
  },
  {
    id: "core-06",
    title: "AI Consulting & Integrations",
    description:
      "We help you decide where AI actually fits in your business, then connect the right tools to the systems you already use, with clear scope and honest expectations.",
    icon: Sparkles,
    status: "AVAILABLE",
    features: [
      "AI Readiness Assessment",
      "AI Quality & Accuracy Audits",
      "Team Workshops & Training",
      "Tool & API Integration Planning",
    ],
    learnMoreHref: "/services/ai-consulting",
    accent: {
      glow: "rgba(167,139,250,0.22)",
      text: "text-violet-300",
      chip: "bg-violet-400/10",
      border: "hover:border-violet-300/40",
      bar: "bg-violet-400/70",
    },
    visual: "nodes",
    span: "lg:col-span-2",
  },
];

const statusStyles: Record<ServiceStatus, string> = {
  AVAILABLE: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
  "IN DEVELOPMENT": "bg-amber-400/10 text-amber-300 border-amber-400/30",
  "COMING SOON": "bg-white/10 text-slate-300 border-white/15",
};

/* ---------- decorative mini illustrations (no real data or metrics) ---------- */
function Visual({ kind, bar }: { kind: CoreService["visual"]; bar: string }) {
  if (kind === "chat") {
    return (
      <div className="flex h-24 flex-col justify-center gap-2" aria-hidden="true">
        <div className="w-3/4 rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2">
          <div className="h-1.5 w-4/5 rounded bg-white/30" />
          <div className="mt-1.5 h-1.5 w-1/2 rounded bg-white/20" />
        </div>
        <div className="ml-auto flex w-1/2 items-center gap-1 rounded-2xl rounded-br-sm bg-sky-400/25 px-3 py-2.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-200 motion-reduce:animate-none"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    );
  }
  if (kind === "flow") {
    return (
      <div className="flex h-24 items-center justify-between" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-1 items-center last:flex-none">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-300/40 bg-indigo-400/15">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-300" />
            </div>
            {i < 2 && (
              <div className="relative mx-1 h-px flex-1 overflow-hidden bg-indigo-300/30">
                <span className="absolute inset-y-0 left-0 w-1/3 animate-[flowmove_2.2s_linear_infinite] bg-indigo-200 motion-reduce:animate-none" />
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }
  if (kind === "browser") {
    return (
      <div className="h-24 overflow-hidden rounded-xl border border-white/10 bg-black/30" aria-hidden="true">
        <div className="flex items-center gap-1 border-b border-white/10 px-2.5 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
          <span className="ml-2 h-2 flex-1 rounded bg-white/10" />
        </div>
        <div className="space-y-1.5 p-3">
          <div className="h-2 w-2/3 rounded bg-cyan-300/50" />
          <div className="h-1.5 w-full rounded bg-white/15" />
          <div className="h-1.5 w-5/6 rounded bg-white/10" />
          <div className="mt-2 h-4 w-16 rounded-full bg-cyan-400/40" />
        </div>
      </div>
    );
  }
  if (kind === "chart") {
    const heights = ["35%", "55%", "42%", "75%", "62%", "90%"];
    return (
      <div className="flex h-24 items-end gap-2.5 rounded-xl border border-white/10 bg-black/30 px-3 pb-3 pt-4" aria-hidden="true">
        {heights.map((h, i) => (
          <motion.span
            key={i}
            className={`flex-1 rounded-t ${bar}`}
            initial={{ height: "8%" }}
            whileInView={{ height: h }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 * i, ease: "easeOut" }}
          />
        ))}
      </div>
    );
  }
  if (kind === "nodes") {
    return (
      <div className="relative h-24" aria-hidden="true">
        <svg viewBox="0 0 200 96" className="h-full w-full">
          <g stroke="rgba(167,139,250,0.45)" strokeWidth="1.2">
            <line x1="100" y1="48" x2="30" y2="20" />
            <line x1="100" y1="48" x2="170" y2="22" />
            <line x1="100" y1="48" x2="40" y2="78" />
            <line x1="100" y1="48" x2="165" y2="76" />
          </g>
          <circle cx="100" cy="48" r="9" fill="rgba(167,139,250,0.9)" />
          {[[30, 20], [170, 22], [40, 78], [165, 76]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="rgba(196,181,253,0.55)" />
          ))}
        </svg>
      </div>
    );
  }
  return (
    <div className="grid h-24 grid-cols-3 gap-2" aria-hidden="true">
      {[2, 1, 1].map((n, c) => (
        <div key={c} className="rounded-lg border border-white/10 bg-black/30 p-1.5">
          <div className="mb-1.5 h-1 w-2/3 rounded bg-white/25" />
          {Array.from({ length: n }).map((_, r) => (
            <div key={r} className="mb-1 h-4 rounded bg-amber-300/30" />
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------- 3D tilt card (mouse only; off for touch + reduced motion) ---------- */
function TiltCard({
  glow,
  className,
  children,
}: {
  glow: string;
  className: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 180, damping: 18 });
  const glare = useTransform(
    [mx, my],
    ([x, y]: number[]) =>
      `radial-gradient(380px circle at ${x * 100}% ${y * 100}%, ${glow}, transparent 62%)`
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1100, transformStyle: "preserve-3d" }}
      className={className}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glare }}
      />
      {children}
    </motion.div>
  );
}

export default function CoreServices() {
  return (
    <section id="core-services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
            Focused Capabilities
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Our Core Services
          </h2>
          <p className="mt-4 text-slate-400">
            Practical digital solutions we develop to simplify operations, improve customer
            engagement, and support business growth.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {coreServices.map((s, index) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={s.span}
              >
                <TiltCard
                  glow={s.accent.glow}
                  className={`group relative flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#0A1020] p-7 transition-colors ${s.accent.border}`}
                >
                  <div className="relative">
                    <div className="flex items-center justify-between gap-2" style={{ transform: "translateZ(30px)" }}>
                      <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${s.accent.chip} ${s.accent.text}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyles[s.status]}`}>
                        {s.status}
                      </span>
                    </div>

                    <div className="mt-6" style={{ transform: "translateZ(18px)" }}>
                      <Visual kind={s.visual} bar={s.accent.bar} />
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-white">{s.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{s.description}</p>
                    {s.statusNote && (
                      <p className="mt-2 text-xs font-medium text-amber-300">Note: {s.statusNote}</p>
                    )}

                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs font-medium text-slate-300">
                          <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${s.accent.text}`} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <Link
                      href={s.learnMoreHref}
                      className={`inline-flex items-center gap-1 text-sm font-semibold text-slate-200 transition-colors hover:text-white`}
                    >
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/start-a-project"
                      className="inline-flex items-center rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      Book a Consultation
                    </Link>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
