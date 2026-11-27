import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { FadeIn, PageHero } from "@/components/ui/Motion";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.name}`,
  description: `How ${siteConfig.name} collects, uses, and protects your business enquiry information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white text-[#0A192F]">
      <PageHero
        badge="Legal"
        title="Privacy Policy"
        description="Last updated: November 2026"
      />

      <FadeIn className="mx-auto max-w-3xl space-y-8 px-4 py-16 text-sm leading-relaxed text-slate-600 sm:px-6 lg:px-8">
        <section>
          <h2 className="text-lg font-bold text-[#0A192F]">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you submit a project enquiry or contact form on{" "}
            {siteConfig.name}, we collect the business contact details you
            voluntarily provide, such as your name, business name, email
            address, phone number, and project requirements. We do not collect
            sensitive personal documents through our public enquiry forms.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0A192F]">
            2. How We Use Information
          </h2>
          <p className="mt-2">
            We use your submitted details strictly to evaluate your project
            request, communicate with you regarding proposals or support, and
            improve our services. We never sell or rent your contact details to
            third parties.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-[#0A192F]">
            3. Data Security &amp; Contact
          </h2>
          <p className="mt-2">
            Enquiry records are stored in protected cloud databases with access
            controls. For data deletion or privacy requests, contact us at{" "}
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