import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  Landmark,
  Building2,
  Factory,
  Briefcase,
  Rocket,
  Layers,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { FadeIn, PageHero, StaggerCard, StaggerGrid } from "@/components/ui/Motion";

export const metadata: Metadata = {
  title: `Sector Capabilities | ${siteConfig.name}`,
  description:
    "Websites, AI assistants, workflow automation, data dashboards, and lead management tailored to operational workflows.",
};

const domains = [
  {
    name: "Education & Training Workflows",
    desc: "Structured web portals, automated inquiry handling, FAQ assistants, and reporting dashboards.",
    icon: GraduationCap,
  },
  {
    name: "Care & Appointment Workflows",
    desc: "Appointment scheduling automation, service FAQ assistants, and organized inquiry tracking.",
    icon: Stethoscope,
  },
  {
    name: "Commerce & Digital Storefronts",
    desc: "Responsive web applications, product catalogues, customer inquiry flows, and sales analytics.",
    icon: ShoppingBag,
  },
  {
    name: "Finance & Record Workflows",
    desc: "Document data workflows, structured reporting views, and clear inquiry routing.",
    icon: Landmark,
  },
  {
    name: "Property & Inquiry Pipelines",
    desc: "Web inquiry capture, automated follow-up workflows, and lead pipeline visibility.",
    icon: Building2,
  },
  {
    name: "Operations & Production Reporting",
    desc: "Power BI and spreadsheet dashboards, KPI tracking, and workflow automation.",
    icon: Factory,
  },
  {
    name: "Advisory & Service Operations",
    desc: "Modern service websites, automated email/booking flows, and structured reporting.",
    icon: Briefcase,
  },
  {
    name: "New Product & MVP Builds",
    desc: "Next.js and TypeScript web apps, database-backed workflows, and modular AI integrations.",
    icon: Rocket,
  },
  {
    name: "Multi-Workflow Business Systems",
    desc: "Connected web apps, automation pipelines (n8n), and data dashboards with human quality review.",
    icon: Layers,
  },
];

export default function IndustriesPage() {
  return (
    <div className="bg-white text-[#0A192F]">
      <PageHero
        badge="Build. Automate. Grow."
        title="Solutions Across Operational Workflows"
        description="Practical web, automation, assistant, and analytics architectures built around real business processes."
      />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {domains.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerCard
                key={item.name}
                className="group rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-colors hover:border-blue-200 hover:shadow-lg"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold">{item.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </StaggerCard>
            );
          })}
        </StaggerGrid>

        <FadeIn
          delay={0.2}
          className="mt-16 flex flex-wrap items-center justify-center gap-4 text-center"
        >
          <Link
            href="/start-a-project"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-700"
          >
            Get a Quote <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-8 py-3.5 text-sm font-semibold text-[#0A192F] transition-all hover:border-blue-300 hover:bg-slate-50"
          >
            Explore Our Services
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}