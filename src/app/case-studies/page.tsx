import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, PlayCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SpotlightCard } from "@/components/demo/fx";

export const metadata: Metadata = {
  title: `Case Studies | ${siteConfig.name}`,
  description:
    "Verified architecture breakdowns and solution concepts—never synthetic case studies or fabricated metrics.",
};

const demos = [
  ["AI Chatbot", "/demo/chatbot"],
  ["CRM Pipeline", "/demo/crm"],
  ["Automation Workflow", "/demo/automation"],
  ["Business Dashboard", "/demo/dashboard"],
  ["Business Website", "/demo/website"],
];

export default function CaseStudiesPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-200">
          Verified Breakdowns
        </span>
        <h1 className="mt-5 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl">
          Case Studies
        </h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          We publish case studies only for verified engagements—never fake
          clients, testimonials, or fabricated results.
        </p>

        <SpotlightCard className="mt-14 border-dashed p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-indigo-300">
            <FileText className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-xl font-bold text-white">No Published Case Studies Yet</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-400">
            Until then, you can try our working demos yourself, browse our
            services, or share your requirements to discuss a tailored build.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {demos.map(([t, h]) => (
              <Link key={h} href={h} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-indigo-400/50 hover:text-white">
                <PlayCircle className="h-3.5 w-3.5 text-sky-300" /> {t}
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/start-a-project" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:scale-[1.03]">
              Get a Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40">
              Explore Our Services
            </Link>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}
