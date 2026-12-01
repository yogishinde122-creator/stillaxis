import type { Metadata } from "next";
import ChatDemo from "@/components/demo/ChatDemo";

export const metadata: Metadata = {
  title: "AI Chatbot Demo | StillAxis",
  description:
    "Try the StillAxis AI chatbot demo: instant answers from approved business information, lead capture, multilingual replies and human handover. Sample data only.",
};

export default function ChatbotDemoPage() {
  return <ChatDemo />;
}
