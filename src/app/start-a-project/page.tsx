import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { FadeIn, PageHero } from "@/components/ui/Motion";
import EnquiryForm from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: `Start a Project | ${siteConfig.name}`,
  description:
    "Tell us about your AI automation, software, or data intelligence requirements.",
};

export default function StartAProjectPage() {
  return (
    <div className="bg-white text-[#0A192F]">
      <PageHero
        badge="Project Enquiry"
        title="Start Your Project"
        description="Share your goals, timeline, and required service. Our team will respond with a clear, practical roadmap."
      />

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <FadeIn className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <EnquiryForm />
        </FadeIn>
      </div>
    </div>
  );
}