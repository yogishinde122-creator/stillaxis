import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { departments, getServicesByDepartment } from "@/config/services";
import type { ServiceStatus } from "@/types/agency";
import {
  FadeIn,
  PageHero,
  StaggerCard,
  StaggerGrid,
} from "@/components/ui/Motion";

export const metadata: Metadata = {
  title: `Services | ${siteConfig.name}`,
  description:
    "Explore all 52 AI and digital services organized across 7 core technology departments.",
};

const statusStyles: Record<ServiceStatus, string> = {
  AVAILABLE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "IN DEVELOPMENT": "bg-amber-50 text-amber-700 border-amber-200",
  "COMING SOON": "bg-slate-100 text-slate-600 border-slate-200",
};

export default function ServicesPage() {
  return (
    <div className="bg-white text-[#0A192F]">
      <PageHero
        badge="AI-Powered. Human-Managed."
        title="Complete AI & Digital Service Catalogue"
        description="All 52 specialized capabilities organized across 7 core departments, with transparent availability status."
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-20">
          {departments.map((dept) => {
            const deptServices = getServicesByDepartment(dept.slug);
            return (
              <section
                key={dept.slug}
                className="border-t border-slate-200 pt-12 first:border-t-0 first:pt-0"
              >
                <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
                      Department {dept.number} • {deptServices.length} Services
                    </span>
                    <h2 className="mt-1 text-2xl font-bold text-[#0A192F] sm:text-3xl">
                      {dept.name}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm text-slate-600">
                      {dept.shortDescription}
                    </p>
                  </div>
                  <Link
                    href={`/services/${dept.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-violet-600"
                  >
                    Explore Department
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </FadeIn>

                <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {deptServices.map((srv) => (
                    <StaggerCard
                      key={srv.id}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-blue-200 hover:shadow-md"
                    >
                      <div>
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyles[srv.status]}`}
                        >
                          {srv.status}
                        </span>
                        <h3 className="mt-3 text-base font-bold text-[#0A192F]">
                          {srv.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {srv.shortDescription}
                        </p>
                      </div>

                      <Link
                        href={`/services/${dept.slug}/${srv.slug}`}
                        className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-violet-600"
                      >
                        View Service Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </StaggerCard>
                  ))}
                </StaggerGrid>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}