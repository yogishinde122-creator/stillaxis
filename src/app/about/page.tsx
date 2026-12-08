import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Cpu, Users, CheckCircle2, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SpotlightCard, NumberTicker } from "@/components/demo/fx";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.name}`,
  description: siteConfig.description,
};

const values = [
  {
    title: "AI-Powered. Human-Managed.",
    desc: "We use modern AI to accelerate engineering and automate workflows, while real engineers own architecture, security, and quality.",
    icon: Cpu,
    color: "129,140,248",
  },
  {
    title: "Honest Engineering",
    desc: "No inflated claims, no fabricated metrics, and no bloated templates. We build only what genuinely helps your business.",
    icon: ShieldCheck,
    color: "52,211,153",
  },
  {
    title: "Direct Collaboration",
    desc: "Transparent timelines, clear communication, and ongoing human support from discovery through post-launch scaling.",
    icon: Users,
    color: "232,121,249",
  },
];

const focusAreas = [
  "Artificial Intelligence & Agents",
  "AI Workflow Automation",
  "Custom Software & SaaS Products",
  "Data & Business Intelligence",
  "AI-Assisted Digital Marketing",
  "Enterprise AI Consulting",
];

export default function AboutPage() {
  return (
    <div className="relative py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-200">
          {siteConfig.tagline}
        </span>
        <h1 className="mt-5 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
          We build the
          <br />
          <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 bg-clip-text">
            quiet engine
          </span>{" "}
          behind your business.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
          {siteConfig.description}
        </p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-400">
          <MapPin className="h-4 w-4" /> Pune, India · serving clients across India
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["Departments", 7],
            ["Services", 52],
            ["Core services", 5],
            ["Live demos", 5],
          ].map(([l, v]) => (
            <SpotlightCard key={l as string} className="p-5 text-center">
              <p className="text-4xl font-extrabold text-white">
                <NumberTicker value={v as number} />
              </p>
              <p className="mt-1 text-xs text-slate-400">{l}</p>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {values.map((item) => {
            const Icon = item.icon;
            return (
              <SpotlightCard key={item.title} className="p-6" color={item.color}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <Icon className="h-5 w-5" style={{ color: `rgb(${item.color})` }} />
                </span>
                <h2 className="mt-5 text-base font-bold text-white">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </SpotlightCard>
            );
          })}
        </div>

        <SpotlightCard className="mt-14 p-8">
          <h2 className="text-2xl font-bold text-white">Our Long-Term Focus</h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {focusAreas.map((focus) => (
              <div key={focus} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-300" />
                {focus}
              </div>
            ))}
          </div>
        </SpotlightCard>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-indigo-500/15 to-fuchsia-500/15 p-8 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-bold text-white">Want to work with us?</h3>
            <p className="mt-1 text-sm text-slate-300">
              Let&apos;s discuss your goals and map out a practical plan.
            </p>
          </div>
          <Link
            href="/start-a-project"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:scale-[1.03]"
          >
            Get a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
