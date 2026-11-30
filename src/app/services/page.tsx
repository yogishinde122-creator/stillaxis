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
    <div className="bg-white py-20 text-[#0A192F] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-3xl">
          <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
            Custom Development &amp; Practical Solutions
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Complete Service Catalogue
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            We develop and customize 52 web, software, automation, assistant,
            and data solutions across 7 core departments, with transparent
            availability status.
          </p>
        </FadeIn>

        <div className="mt-16 space-y-20">
          {departments.map((dept, index) => {
            const Icon = iconMap[dept.iconName];
            const deptServices = getServicesByDepartment(dept.slug);
            return (
              <section key={dept.slug} id={dept.slug} className="scroll-mt-24">
                <FadeIn className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
                  <div>
                    <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-blue-600">
                      <Icon className="h-4 w-4" />
                      <span>
                        Department {String(index + 1).padStart(2, "0")} •{" "}
                        {deptServices.length} Services
                      </span>
                    </div>
                    <h2 className="mt-2 text-2xl font-bold text-[#0A192F] sm:text-3xl">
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
                    Explore Department <ArrowRight className="h-4 w-4" />
                  </Link>
                </FadeIn>

                <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {deptServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${dept.slug}/${service.slug}`}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyles[service.status]}`}
                          >
                            {service.status}
                          </span>
                        </div>
                        <h3 className="mt-4 text-base font-bold text-[#0A192F] group-hover:text-blue-600">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {service.shortDescription}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                        View Service Details{" "}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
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