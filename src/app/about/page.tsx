import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Cpu, Users, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.name}`,
  description: siteConfig.description,
};

const values = [
  {
    title: "AI-Powered. Human-Managed.",
    desc: "We use modern AI to accelerate engineering and automate workflows, while real engineers own architecture, security, and quality.",
    icon: Cpu,
  },
  {
    title: "Honest Engineering",
    desc: "No inflated claims, no fabricated metrics, and no bloated templates. We build only what genuinely helps your business.",
    icon: ShieldCheck,
  },
  {
    title: "Direct Collaboration",
    desc: "Transparent timelines, clear communication, and ongoing human support from discovery through post-launch scaling.",
    icon: Users,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white py-20 text-[#0A192F]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          {siteConfig.tagline}
        </span>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          About {siteConfig.name}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-600">
          {siteConfig.description}
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-8">
          <h2 className="text-2xl font-bold">Our Long-Term Focus</h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              "Artificial Intelligence & Agents",
              "AI Workflow Automation",
              "Custom Software & SaaS Products",
              "Data & Business Intelligence",
              "AI-Assisted Digital Marketing",
              "Enterprise AI Consulting",
            ].map((focus) => (
              <div
                key={focus}
                className="flex items-center gap-2.5 text-sm text-slate-700"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                <span>{focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0A192F] p-8 text-white sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-bold">Want to work with us?</h3>
            <p className="mt-1 text-sm text-slate-300">
              Let&apos;s discuss your goals and map out a practical plan.
            </p>
          </div>
          <Link
            href="/start-a-project"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500"
          >
            Start a Project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}