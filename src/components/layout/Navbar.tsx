"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Globe,
  Workflow,
  Bot,
  BarChart3,
  Sparkles,
  Compass,
  Layers,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { departments } from "@/config/services";
import type { DepartmentIconName } from "@/types/agency";

const iconMap: Record<DepartmentIconName, React.ElementType> = {
  Globe,
  Workflow,
  Bot,
  BarChart3,
  Sparkles,
  Compass,
  Layers,
};

export default function Navbar() {
  const pathname = usePathname();
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo / Name */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-[#0A192F]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-xs font-bold text-white shadow-sm">
            AI
          </span>
          <span>
            {siteConfig.name}
            <span className="text-blue-600">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
              isActive("/")
                ? "text-blue-600"
                : "text-slate-600 hover:text-[#0A192F]"
            }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={`text-sm font-medium transition-colors ${
              isActive("/about")
                ? "text-blue-600"
                : "text-slate-600 hover:text-[#0A192F]"
            }`}
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                isActive("/services")
                  ? "text-blue-600"
                  : "text-slate-600 hover:text-[#0A192F]"
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  isServicesOpen ? "rotate-180 text-blue-600" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {isServicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full w-[620px] -translate-x-1/2 pt-2"
                >
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
                    <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        7 Core AI Departments
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setIsServicesOpen(false)}
                        className="text-xs font-semibold text-blue-600 hover:text-violet-600"
                      >
                        View All 52 Services →
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {departments.map((dept) => {
                        const Icon = iconMap[dept.iconName];
                        return (
                          <Link
                            key={dept.slug}
                            href={`/services/${dept.slug}`}
                            onClick={() => setIsServicesOpen(false)}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                          >
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-[#0A192F] group-hover:text-blue-600">
                                {dept.name}
                              </div>
                              <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                                {dept.shortDescription}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/industries"
            className={`text-sm font-medium transition-colors ${
              isActive("/industries")
                ? "text-blue-600"
                : "text-slate-600 hover:text-[#0A192F]"
            }`}
          >
            Industries
          </Link>

          <Link
            href="/projects"
            className={`text-sm font-medium transition-colors ${
              isActive("/projects")
                ? "text-blue-600"
                : "text-slate-600 hover:text-[#0A192F]"
            }`}
          >
            Projects
          </Link>

          <Link
            href="/insights"
            className={`text-sm font-medium transition-colors ${
              isActive("/insights")
                ? "text-blue-600"
                : "text-slate-600 hover:text-[#0A192F]"
            }`}
          >
            Insights
          </Link>

          <Link
            href="/contact"
            className={`text-sm font-medium transition-colors ${
              isActive("/contact")
                ? "text-blue-600"
                : "text-slate-600 hover:text-[#0A192F]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Link
            href="/start-a-project"
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-blue-700"
          >
            Get a Quote
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 pb-6 pt-3">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                About
              </Link>

              {/* Mobile Services Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Services
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      isMobileServicesOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                  />
                </button>
                {isMobileServicesOpen && (
                  <div className="mt-1 space-y-1 pl-4">
                    <Link
                      href="/services"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block rounded-lg px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50"
                    >
                      All 52 Services →
                    </Link>
                    {departments.map((dept) => (
                      <Link
                        key={dept.slug}
                        href={`/services/${dept.slug}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      >
                        {dept.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/industries"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Industries
              </Link>
              <Link
                href="/projects"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Projects
              </Link>
              <Link
                href="/insights"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Insights
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Contact
              </Link>

              <div className="pt-3">
                <Link
                  href="/start-a-project"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Get a Quote
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}