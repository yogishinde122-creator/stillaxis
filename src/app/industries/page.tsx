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
  Store,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { FadeIn, PageHero, StaggerCard, StaggerGrid } from "@/components/ui/Motion";

export const metadata: Metadata = {
  title: `Industries We Serve | ${siteConfig.name}`,
  description:
    "AI automation, software development, and data intelligence tailored to your industry.",
};

const industries = [
  { name: "Education", desc: "Student portals, automated admission enquiries, and learning analytics dashboards.", icon: GraduationCap },
  { name: "Healthcare", desc: "Appointment automation, patient FAQ assistants, and clean operational portals.", icon: Stethoscope },
  { name: "Retail & E-commerce", desc: "Fast storefronts, AI customer support, and inventory & sales intelligence.", icon: ShoppingBag },
  { name: "Finance & Accounting", desc: "Document OCR workflows, client portals, and structured financial analytics.", icon: Landmark },
  { name: "Real Estate", desc: "24/7 WhatsApp & web lead qualification agents and CRM pipeline automation.", icon: Building2 },
  { name: "Manufacturing", desc: "Operations dashboards, demand forecasting systems, and internal reporting tools.", icon: Factory },
  { name: "Professional Services", desc: "Enquiry management, proposal workflows, and executive BI reporting.", icon: Briefcase },
  { name: "Startups", desc: "Rapid AI SaaS MVP engineering, scalable cloud backends, and product UI/UX.", icon: Rocket },
  { name: "Small & Medium Businesses", desc: "Practical websites, AI agents (Marathi/Hindi in development), and time-saving workflow automation.", icon: Store },
];

export default function IndustriesPage() {
  return (
    <div className="bg-white text-[#0A192F]">
      <PageHero
        badge="Domain Focus"
        title="Industries We Serve"
        description="Adaptable AI and digital architectures engineered around real sector workflows."
      />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <StaggerCard
                key={ind.name}
                className="group rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition-colors hover:border-blue-200 hover:shadow-lg"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold">{ind.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {ind.desc}
                </p>
              </StaggerCard>
            );
          })}
        </StaggerGrid>

        <FadeIn delay={0.2} className="mt-16 text-center">
          <Link
            href="/start-a-project"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-700"
          >
            Discuss Your Industry Use Case <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}