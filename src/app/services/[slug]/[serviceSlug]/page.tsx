import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  services,
  getDepartmentBySlug,
  getServiceBySlug,
} from "@/config/services";
import type { ServiceStatus } from "@/types/agency";
import { FadeIn } from "@/components/ui/Motion";

const statusStyles: Record<ServiceStatus, string> = {
  AVAILABLE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "IN DEVELOPMENT": "bg-amber-50 text-amber-700 border-amber-200",
  "COMING SOON": "bg-slate-100 text-slate-600 border-slate-200",
};

export function generateStaticParams() {
  return services.map((s) => ({
    slug: s.departmentSlug,
    serviceSlug: s.slug,
  }));
}

export default async function IndividualServicePage({
  params,
}: {
  params: Promise<{ slug: string; serviceSlug: string }>;
}) {
  const { slug, serviceSlug } = await params;
  const service = getServiceBySlug(slug, serviceSlug);
  const dept = getDepartmentBySlug(slug);

  if (!service || !dept) {
    notFound();
  }

  return (
    <div className="bg-white py-16 text-[#0A192F] sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/services/${dept.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {dept.name}
        </Link>

        <FadeIn className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {dept.name}
            </span>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[service.status]}`}
            >
              {service.status}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            {service.shortDescription}
          </p>
        </FadeIn>

        {/* Problem Solved */}
        <FadeIn
          delay={0.08}
          className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8"
        >
          <h2 className="text-lg font-bold text-[#0A192F]">
            Business Problem It Solves
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {service.problemSolved}
          </p>
        </FadeIn>

        {/* Benefits & Use Cases */}
        <FadeIn
          delay={0.14}
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#0A192F]">Key Benefits</h2>
            <ul className="mt-4 space-y-2.5">
              {service.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-[#0A192F]">
              Possible Use Cases
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              {service.useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-600" />
                  <span>{uc}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        {/* Technologies */}
        <FadeIn
          delay={0.2}
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-6"
        >
          <h2 className="text-lg font-bold text-[#0A192F]">
            Relevant Technologies
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {service.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </FadeIn>

        {/* CTA */}
        <FadeIn
          delay={0.24}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0A192F] p-8 text-white sm:flex-row sm:items-center"
        >
          <div>
            <h3 className="text-xl font-bold">
              Interested in {service.title}?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Discuss your use case with our team and get a realistic plan.
            </p>
          </div>
          <Link
            href="/start-a-project"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500"
          >
            Get a Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}