import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { departments } from "@/config/services";

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "How We Work", href: "/how-we-work" },
  { name: "Industries", href: "/industries" },
  { name: "Projects", href: "/projects" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Insights / Blog", href: "/insights" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-[#0A192F]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-xs font-bold text-white">
                AI
              </span>
              <span>
                {siteConfig.name}
                <span className="text-blue-600">.</span>
              </span>
            </Link>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              {siteConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              {siteConfig.description}
            </p>
          </div>

          {/* 7 Departments Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A192F]">
              Departments
            </h3>
            <ul className="mt-4 space-y-2.5">
              {departments.map((dept) => (
                <li key={dept.slug}>
                  <Link
                    href={`/services/${dept.slug}`}
                    className="text-sm text-slate-600 transition-colors hover:text-blue-600"
                  >
                    {dept.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Pages Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A192F]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 transition-colors hover:text-blue-600"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & CTA Column */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0A192F]">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-blue-600"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-blue-600"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <span>{siteConfig.contact.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>

            <Link
              href="/start-a-project"
              className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#0A192F] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
            >
              Get a Quote
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-blue-600"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-blue-600"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}