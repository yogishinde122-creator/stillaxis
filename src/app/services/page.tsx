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
import { SpotlightCard } from "@/components/demo/fx";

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
  AVAILABLE: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
  "IN DEVELOPMENT": "bg-amber-400/10 text-amber-300 border-amber-400/30",
  "COMING SOON": "bg-white/10 text-slate-400 border-white/10",
};

export default function ServicesCataloguePage() {
  return (
    <div className="relative overflow-hidden bg-white text-[#0A192F]">
      {/* HERO */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-indigo-500/25 blur-[110px]" />
        <div className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-indigo-200">
              <Sparkles className="h-3.5 w-3.5" />
              Custom Development &amp; Practical Solutions
            </div>
            <h1 className="mt-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
              Complete Service{" "}
              <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 bg-clip-text">
                Catalogue
              </span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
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
                  ? "border-y border-white/5 bg-white/[0.02]"
                  : ""
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <FadeIn className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-300">
                      <Icon className="h-4 w-4" />
                      <span>
                        Department {String(index + 1).padStart(2, "0")} •{" "}
                        {deptServices.length} Services
                      </span>
                    </div>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                      {dept.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {dept.shortDescription}
                    </p>
                  </div>
                  <Link
                    href={`/services/${dept.slug}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-sky-300 transition-colors hover:border-sky-300/50"
                  >
                    Explore Department <ArrowRight className="h-4 w-4" />
                  </Link>
                </FadeIn>

                <StaggerGrid className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {deptServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${dept.slug}/${service.slug}`}
                      className="group block h-full"
                    >
                      <SpotlightCard className="flex h-full flex-col justify-between p-7 transition-transform duration-300 group-hover:-translate-y-1">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sky-300 transition-colors group-hover:bg-indigo-500 group-hover:text-white">
                              <Icon className="h-5 w-5" />
                            </div>
                            <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyles[service.status]}`}>
                              {service.status}
                            </span>
                          </div>
                          <h3 className="mt-5 text-lg font-bold text-white">{service.title}</h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{service.shortDescription}</p>
                        </div>
                        <div className="mt-6 flex items-center border-t border-white/10 pt-4">
                          <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-200 transition-colors group-hover:text-sky-300">
                            View Service Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </SpotlightCard>
                    </Link>
                  ))}
                </StaggerGrid>
              </div>
            </section>
          );
        })}
      </div>

      {/* FINAL CTA SECTION (Matching HomePage Final CTA) */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-indigo-500/15 to-fuchsia-500/15 px-8 py-16 text-center text-white sm:px-16">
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
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-slate-900 transition hover:scale-[1.03]"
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