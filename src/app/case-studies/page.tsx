import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Case Studies | ${siteConfig.name}`,
  description:
    "Verified architecture breakdowns and solution concepts—never synthetic case studies or fabricated metrics.",
};

export default function CaseStudiesPage() {
  return (
    <div className="bg-white py-20 text-[#0A192F]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
          Verified Breakdowns
        </span>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Case Studies
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          We publish case studies only for verified engagements—never fake
          clients, testimonials, or fabricated results.
        </p>

        <div className="mt-14 rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
            <FileText className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-xl font-bold">
            No Published Case Studies Yet
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
            Explore our working demos and solution concepts on the Projects
            page, browse our services, or share your requirements to discuss a
            tailored build.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/start-a-project"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Get a Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0A192F] hover:border-blue-300"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}