import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Workflow,
  Bot,
  BarChart3,
  Sparkles,
  Compass,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { departments, getServicesByDepartment } from "@/config/services";
import type { DepartmentIconName, ServiceStatus } from "@/types/agency";
import { FadeIn, StaggerGrid } from "@/components/ui/Motion";

const iconMap: Record<DepartmentIconName, React.ElementType> = {
  Globe,
  Workflow,
  Bot,
  BarChart3,
  Sparkles,
  Compass,
  Layers,
};

const statusStyles: Record<ServiceStatus, string> = {
  AVAILABLE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "IN DEVELOPMENT": "bg-amber-50 text-amber-700 border-amber-200",
  "COMING SOON": "bg-slate-100 text-slate-600 border-slate-200",
};

export default function ServicesCataloguePage() {
  return (
    <div className="relative overflow-hidden bg-white text-[#0A192F]">
      {/* HERO SECTION (Matching HomePage Hero) */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 via-white to-white py-20 sm:py-28">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-700 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-violet-600" />
              Custom Development &amp; Practical Solutions
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#0A192F] sm:text-5xl">
              Complete Service{" "}
              <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                Catalogue
              </span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              We develop and customize 52 web, software, automation, assistant,
              and data solutions across 7 core departments, with transparent
              availability status.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* DEPARTMENTS & SERVICES (Alternating White & Slate-50/70 Sections like HomePage) */}
      <div>
        {departments.map((dept, index) => {
          const Icon = iconMap[dept.iconName];
          const deptServices = getServicesByDepartment(dept.slug);
          const isAlternatingBg = index % 2 === 1;

          return (
            <section
              key={dept.slug}
              id={dept.slug}
              className={`scroll-mt-24 py-20 ${
                isAlternatingBg
                  ? "border-y border-slate-100 bg-slate-50/70"
                  : "bg-white"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <FadeIn className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-600">
                      <Icon className="h-4 w-4" />
                      <span>
                        Department {String(index + 1).padStart(2, "0")} •{" "}
                        {deptServices.length} Services
                      </span>
                    </div>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F]">
                      {dept.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {dept.shortDescription}
                    </p>
                  </div>
                  <Link
                    href={`/services/${dept.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-blue-600 transition-colors hover:border-blue-300 hover:text-violet-600"
                  >
                    Explore Department <ArrowRight className="h-4 w-4" />
                  </Link>
                </FadeIn>

                <StaggerGrid className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {deptServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${dept.slug}/${service.slug}`}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyles[service.status]}`}
                          >
                            {service.status}
                          </span>
                        </div>
                        <h3 className="mt-5 text-lg font-bold text-[#0A192F] transition-colors group-hover:text-blue-600">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                          {service.shortDescription}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 transition-colors group-hover:text-blue-600">
                          View Service Details{" "}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </StaggerGrid>
              </div>
            </section>
          );
        })}
      </div>

      {/* FINAL CTA SECTION (Matching HomePage Final CTA) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0A192F] px-8 py-16 text-center text-white shadow-xl sm:px-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-violet-600/30 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-300">
                <ShieldCheck className="h-4 w-4" />
                Build. Automate. Grow.
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Not Sure Which Solution Fits Best?
              </h2>
              <p className="mt-4 text-base text-slate-300">
                Tell us what you want to build or automate, and we will map out
                a practical solution tailored to your workflow.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/start-a-project"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-transparent px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-slate-400"
                >
                  View Demos &amp; Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}