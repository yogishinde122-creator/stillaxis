import type { Metadata } from "next";
import CrmDemo from "@/components/demo/CrmDemo";

export const metadata: Metadata = {
  title: "Inquiry & CRM Demo | StillAxis",
  description:
    "Try the StillAxis inquiry and CRM demo: a lead pipeline with instant capture, follow-up reminders and a one-glance overview. Sample data only.",
};

export default function CrmDemoPage() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#050816] text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-[460px] w-[460px] rounded-full bg-blue-600/25 blur-[130px]" />
        <div className="absolute -right-24 bottom-0 h-[500px] w-[500px] rounded-full bg-violet-600/25 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>
      <CrmDemo />
    </div>
  );
}
