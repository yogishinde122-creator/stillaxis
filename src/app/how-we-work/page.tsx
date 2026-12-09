import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SpotlightCard } from "@/components/demo/fx";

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
    <div className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-200">
            Delivery Process
          </span>
          <h1 className="mt-5 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl">
            How We Work
          </h1>
          <p className="mt-4 text-slate-300">
            A structured, transparent engineering process with zero guesswork.
          </p>
        </div>

        <div className="relative mt-14">
          <div className="absolute bottom-4 left-[27px] top-4 w-px bg-gradient-to-b from-sky-400 via-indigo-400 to-fuchsia-400 opacity-40 sm:left-[39px]" />
          <div className="space-y-6">
            {steps.map((s) => (
              <div key={s.step} className="relative flex gap-4 sm:gap-6">
                <span className="z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/40 bg-[#0b1020] text-sm font-extrabold text-indigo-200 shadow-[0_0_24px_rgba(129,140,248,0.35)] sm:h-20 sm:w-20 sm:text-xl">
                  {s.step}
                </span>
                <SpotlightCard className="flex-1 p-6">
                  <h2 className="text-lg font-bold text-white sm:text-xl">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.desc}</p>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <Link
            href="/start-a-project"
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-slate-900 transition hover:scale-[1.03]"
          >
            Start Your Project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
