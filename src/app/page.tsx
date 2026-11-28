"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  Globe,
  Workflow,
  Bot,
  BarChart3,
  Sparkles,
  Compass,
  Layers,
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  Landmark,
  Building2,
  Factory,
  Briefcase,
  Rocket,
  Store,
  ShieldCheck,
  Users,
  CheckCircle2,
  Cpu,
  MessageSquare,
  LifeBuoy,
  FolderOpen,
} from "lucide-react";
import {
  departments,
  getFeaturedServices,
  getServicesByDepartment,
} from "@/config/services";
import type { DepartmentIconName, ServiceStatus } from "@/types/agency";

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

const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "PostgreSQL",
  "Supabase",
  "OpenAI",
  "Gemini",
  "Claude",
  "n8n",
  "Power BI",
  "Vercel",
];

const industries = [
  { name: "Education", icon: GraduationCap },
  { name: "Healthcare", icon: Stethoscope },
  { name: "Retail & E-commerce", icon: ShoppingBag },
  { name: "Finance & Accounting", icon: Landmark },
  { name: "Real Estate", icon: Building2 },
  { name: "Manufacturing", icon: Factory },
  { name: "Professional Services", icon: Briefcase },
  { name: "Startups", icon: Rocket },
  { name: "Small & Medium Businesses", icon: Store },
];

const processSteps = [
  {
    step: "01",
    title: "Understand Business Requirements",
    desc: "We study your operational bottlenecks, goals, and existing systems before proposing any technology.",
  },
  {
    step: "02",
    title: "Strategy & Solution Planning",
    desc: "We define a clear architecture, database schema, timeline, and realistic scope tailored to your budget.",
  },
  {
    step: "03",
    title: "AI-Assisted Development",
    desc: "We engineer modern software, AI agents, and dashboards using clean TypeScript and cloud infrastructure.",
  },
  {
    step: "04",
    title: "Human Testing & Quality Assurance",
    desc: "Every workflow, guardrail, and interface is manually verified for accuracy, security, and responsiveness.",
  },
  {
    step: "05",
    title: "Deployment & Integration",
    desc: "We launch to production on reliable cloud platforms and connect smoothly with your existing tools.",
  },
  {
    step: "06",
    title: "Ongoing Management & Support",
    desc: "We monitor performance, refine AI workflows, and provide continuous human technical support.",
  },
];

const whyChooseUs = [
  {
    title: "Business-Focused Solutions",
    desc: "Every system is designed to solve measurable operational problems, not just showcase trends.",
    icon: Briefcase,
  },
  {
    title: "AI-Assisted Development",
    desc: "Modern AI tooling accelerates engineering speed while keeping architecture clean and maintainable.",
    icon: Cpu,
  },
  {
    title: "Human Quality Control",
    desc: "Real engineers review code, security policies, and AI outputs before anything reaches your users.",
    icon: Users,
  },
  {
    title: "Custom Solutions",
    desc: "Tailored to your exact workflows rather than forcing your team into rigid templates.",
    icon: CheckCircle2,
  },
  {
    title: "Transparent Communication",
    desc: "Honest timelines, clear milestones, and direct access to the people building your platform.",
    icon: MessageSquare,
  },
  {
    title: "Scalable Architecture & Support",
    desc: "Built on PostgreSQL, Supabase, and Next.js with ongoing human support as your business grows.",
    icon: LifeBuoy,
  },
];

export default function HomePage() {
  const featuredServices = getFeaturedServices();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <div className="relative overflow-hidden bg-white text-[#0A192F]">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-blue-600 via-violet-600 to-blue-500"
      />

      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-slate-50 via-white to-white py-24 sm:py-32">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-700 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-600" />
            AI-Powered. Human-Managed.
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-[#0A192F] sm:text-5xl lg:text-6xl"
          >
            We Build Intelligent Solutions That{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              Move Businesses Forward.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600"
          >
            From AI Automation and Intelligent Chatbots to Modern Software, Data
            Intelligence and Scalable Digital Products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/start-a-project"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-700"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-8 py-3.5 text-sm font-semibold text-[#0A192F] transition-all hover:border-blue-300 hover:bg-slate-50"
            >
              Explore Our Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: TECHNOLOGY MARQUEE */}
      <section className="overflow-hidden border-b border-slate-100 bg-slate-50/70 py-5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max whitespace-nowrap"
        >
          {[...techStack, ...techStack].map((tech, index) => (
            <span
              key={index}
              className="inline-flex shrink-0 items-center gap-2.5 pr-12 text-sm font-semibold tracking-wide text-slate-500"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              {tech}
            </span>
          ))}
        </motion.div>
      </section>

      {/* SECTION 3: OUR CORE SERVICES (7 DEPARTMENTS) */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              7 Core Departments
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Our Core Services
            </h2>
            <p className="mt-3 text-slate-600">
              52 specialized AI and digital capabilities organized across seven
              dedicated technology departments.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept, index) => {
              const Icon = iconMap[dept.iconName];
              const count = getServicesByDepartment(dept.slug).length;
              return (
                <motion.div
                  key={dept.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        {count} Services
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0A192F]">
                      {dept.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {dept.shortDescription}
                    </p>
                  </div>

                  <Link
                    href={`/services/${dept.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-violet-600"
                  >
                    Explore Department
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED SERVICES */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
                Highlighted Capabilities
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
                Featured Services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-violet-600"
            >
              Browse All 52 Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((srv) => (
              <div
                key={srv.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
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
                  href={`/services/${srv.departmentSlug}/${srv.slug}`}
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-violet-600"
                >
                  View Details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: INDUSTRIES WE SERVE */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Domain Focus
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Industries We Serve
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.name}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-blue-200"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-bold text-[#0A192F]">
                    {ind.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: HOW WE WORK */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
              Our Process
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              How We Work
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="text-2xl font-extrabold text-blue-600/30">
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
        </div>
      </section>

      {/* SECTION 7: FEATURED PROJECTS (Honest Empty State) */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Portfolio
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-violet-600"
            >
              Visit Projects Page <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FolderOpen className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#0A192F]">
              Client Case Studies Coming Soon
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
              We publish only verified, real-world client projects—never
              fabricated metrics or placeholder testimonials. Explore our
              service capabilities or request a live architecture demo.
            </p>
            <Link
              href="/start-a-project"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-[#0A192F] hover:border-blue-300"
            >
              Request a Capability Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8: WHY CHOOSE US */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-600">
              Our Advantage
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Why Choose Us
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0A192F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0A192F] px-8 py-16 text-center text-white shadow-xl sm:px-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-violet-600/30 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-300">
                <ShieldCheck className="h-4 w-4" />
                AI-Powered. Human-Managed.
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Transform Your Business?
              </h2>
              <p className="mt-4 text-base text-slate-300">
                Share your goals and we will map out a practical, scalable
                roadmap for your next digital or AI initiative.
              </p>
              <div className="mt-8">
                <Link
                  href="/start-a-project"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  Let&apos;s Discuss Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}