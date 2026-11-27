import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Insights & Blog | ${siteConfig.name}`,
  description:
    "Practical articles on AI automation, software architecture, and business intelligence.",
};

export default function InsightsPage() {
  return (
    <div className="bg-white py-20 text-[#0A192F]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          Knowledge Hub
        </span>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          Insights &amp; Articles
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Practical guides on AI adoption, workflow automation, and modern web
          engineering.
        </p>

        <div className="mt-14 rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <BookOpen className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-xl font-bold">Articles Coming Soon</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
            Our editorial team is preparing practical, no-hype guides on AI
            systems and business automation.
          </p>
          <Link
            href="/services"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0A192F] hover:border-blue-300"
          >
            Explore Our Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}