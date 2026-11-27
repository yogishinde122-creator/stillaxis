import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `How We Work | ${siteConfig.name}`,
  description:
    "Our 6-step AI-assisted, human-managed delivery process from discovery to ongoing support.",
};

const steps = [
  {
    step: "01",
    title: "Understand Business Requirements",
    desc: "We analyze your current workflows, operational bottlenecks, and measurable business goals before suggesting any tools.",
  },
  {
    step: "02",
    title: "Strategy & Solution Planning",
    desc: "We design a clean system architecture, normalized database schema, and phased roadmap aligned with your budget.",
  },
  {
    step: "03",
    title: "AI-Assisted Development",
    desc: "We build fast, maintainable Next.js, TypeScript, Supabase, and AI solutions in transparent milestones.",
  },
  {
    step: "04",
    title: "Human Testing & Quality Assurance",
    desc: "Every feature, AI guardrail, security policy, and mobile layout is manually verified by engineers.",
  },
  {
    step: "05",
    title: "Deployment & Integration",
    desc: "We deploy to production cloud infrastructure and integrate cleanly with your existing business systems.",
  },
  {
    step: "06",
    title: "Ongoing Management & Support",
    desc: "We provide continuous monitoring, updates, and human support as your operations evolve.",
  },
];

export default function HowWeWorkPage() {
  return (
    <div className="bg-white py-20 text-[#0A192F]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
            Delivery Process
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            How We Work
          </h1>
          <p className="mt-4 text-slate-600">
            A structured, transparent engineering process with zero guesswork.
          </p>
        </div>

        <div className="mt-14 space-y-6">
          {steps.map((s) => (
            <div
              key={s.step}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-start sm:p-8"
            >
              <span className="text-3xl font-extrabold text-blue-600/30">
                {s.step}
              </span>
              <div>
                <h2 className="text-xl font-bold">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <Link
            href="/start-a-project"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Start Your Project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}