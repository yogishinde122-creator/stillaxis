import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { FadeIn, PageHero } from "@/components/ui/Motion";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${siteConfig.name}`,
  description: `Terms governing the use of ${siteConfig.name} website and digital services.`,
};

export default function TermsPage() {
  return (
    <div className="bg-white text-[#0A192F]">
      <PageHero
        badge="Legal"
        title="Terms & Conditions"
        description="Last updated: November 2026"
      />

      <FadeIn className="mx-auto max-w-3xl space-y-8 px-4 py-16 text-sm leading-relaxed text-slate-600 sm:px-6 lg:px-8">
        <section>
          <h2 className="text-lg font-bold text-[#0A192F]">
            1. Scope of Services
          </h2>
          <p className="mt-2">
            All AI, software, automation, and analytics engagements with{" "}
            {siteConfig.name} are governed by a written project proposal or
            statement of work agreed upon before development begins. Service
            availability statuses shown on this website are subject to change.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0A192F]">
            2. Intellectual Property
          </h2>
          <p className="mt-2">
            Website content, branding, and reusable frameworks belong to{" "}
            {siteConfig.name}. Ownership of custom client deliverables is
            defined explicitly in each project agreement upon full payment.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0A192F]">
            3. Contact for Queries
          </h2>
          <p className="mt-2">
            If you have questions regarding these terms, reach out to{" "}
            <span className="font-semibold text-[#0A192F]">
              {siteConfig.contact.email}
            </span>
            .
          </p>
        </section>
      </FadeIn>
    </div>
  );
}