import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Case Studies | ${siteConfig.name}`,
  description: "Real-world architecture breakdowns and verified outcomes.",
};

export default function CaseStudiesPage() {
  return (
    <div className="bg-white py-20 text-[#0A192F]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
          Deep Dives
        </span>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Case Studies
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Detailed problem-to-solution breakdowns published only for real,
          verified engagements.
        </p>

        <div className="mt-14 rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
            <FileText className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-xl font-bold">
            No Published Case Studies Yet
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
            We do not publish synthetic case studies. Check back soon or reach
            out to discuss how we would architect a solution for your business.
          </p>
          <Link
            href="/start-a-project"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Start a Conversation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}