import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FolderOpen } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Projects & Portfolio | ${siteConfig.name}`,
  description: "Verified digital platforms, AI systems, and analytics work.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-white py-20 text-[#0A192F]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Portfolio
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Projects &amp; Work
          </h1>
          <p className="mt-4 text-slate-600">
            We showcase only real, verified projects—never fabricated client
            names or placeholder metrics.
          </p>
        </div>

        <div className="mt-14 rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <FolderOpen className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-xl font-bold">
            Published Projects Coming Soon
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
            As projects are completed and approved for public showcase, they
            will be published here directly from our Admin Dashboard.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0A192F] hover:border-blue-300"
            >
              Explore 52 Services
            </Link>
            <Link
              href="/start-a-project"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Request a Live Demo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}