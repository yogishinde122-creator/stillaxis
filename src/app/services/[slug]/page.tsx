import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import {
  departments,
  getDepartmentBySlug,
  getServicesByDepartment,
} from "@/config/services";
import type { ServiceStatus } from "@/types/agency";
import { FadeIn, StaggerCard, StaggerGrid } from "@/components/ui/Motion";

const statusStyles: Record<ServiceStatus, string> = {
  AVAILABLE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "IN DEVELOPMENT": "bg-amber-50 text-amber-700 border-amber-200",
  "COMING SOON": "bg-slate-100 text-slate-600 border-slate-200",
};

const howItWorksSteps = [
  {
    step: "01",
    title: "Discovery & Scope",
    desc: "We review your current process, goals, and existing tools to define a clear, practical scope.",
  },
  {
    step: "02",
    title: "Architecture & Setup",
    desc: "We structure the workflow, data model, or interface cleanly using proven cloud and AI tools.",
  },
  {
    step: "03",
    title: "Testing & Review",
    desc: "We test edge cases, accuracy, and responsiveness with human quality checks before launch.",
  },
  {
    step: "04",
    title: "Launch & Support",
    desc: "We deploy smoothly and provide ongoing guidance and maintenance as your needs evolve.",
  },
];

export function generateStaticParams() {
  return departments.map((dept) => ({ slug: dept.slug }));
}

export default async function DepartmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = getDepartmentBySlug(slug);

  if (!dept) {
    notFound();
  }

  const deptServices = getServicesByDepartment(dept.slug);

  return (
    <div className="bg-white py-16 text-[#0A192F] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Services
        </Link>

        {/* Department Hero / Overview */}
        <FadeIn className="mt-8 max-w-3xl">
          <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
            Department {dept.number} • {deptServices.length} Services
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {dept.name}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            {dept.introduction}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {dept.shortDescription}
          </p>
        </FadeIn>

        {/* Services under Department */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-[#0A192F]">
            Services in {dept.name}
          </h2>
          <StaggerGrid className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                  View Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </section>

        {/* Problems & Benefits */}
        <FadeIn className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-8">
            <h2 className="text-xl font-bold text-[#0A192F]">
              Business Problems We Solve
            </h2>
            <ul className="mt-5 space-y-3">
              {dept.problemsWeSolve.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-8">
            <h2 className="text-xl font-bold text-[#0A192F]">Key Benefits</h2>
            <ul className="mt-5 space-y-3">
              {dept.benefits.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        {/* How It Works */}
        <FadeIn className="mt-16">
          <h2 className="text-2xl font-bold text-[#0A192F]">How It Works</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorksSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="text-xl font-extrabold text-blue-600/40">
                  {item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#0A192F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Tech Stack & Use Cases */}
        <FadeIn className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <h2 className="text-xl font-bold text-[#0A192F]">
              Common Use Cases
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {dept.useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  {uc}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <h2 className="text-xl font-bold text-[#0A192F]">
              Technology Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {dept.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* FAQs */}
        {dept.faqs.length > 0 && (
          <FadeIn className="mt-16">
            <h2 className="text-2xl font-bold text-[#0A192F]">
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-4">
              {dept.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <h3 className="text-base font-bold text-[#0A192F]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        )}

        {/* CTA */}
        <FadeIn className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0A192F] p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3 className="text-2xl font-bold">Need help with {dept.name}?</h3>
            <p className="mt-2 text-sm text-slate-300">
              Tell us about your requirements and get a clear, tailored quote.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/start-a-project"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white hover:bg-blue-500"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-600 bg-transparent px-6 py-3.5 text-sm font-semibold text-white hover:border-slate-400"
            >
              Explore Our Services
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}