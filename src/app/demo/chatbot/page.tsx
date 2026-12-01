import type { Metadata } from "next";
import ChatDemo from "@/components/demo/ChatDemo";

export const metadata: Metadata = {
  title: "AI Chatbot Demo | StillAxis",
  description:
    "Try the StillAxis AI chatbot demo: instant answers from approved business information, lead capture, multilingual replies and human handover. Sample data only.",
};

export default function ChatbotDemoPage() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#050816] text-slate-100">
      {/* Dark premium backdrop: glows + subtle grid (the rest of the site is light) */}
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
      <ChatDemo />
    </div>
  );
}
