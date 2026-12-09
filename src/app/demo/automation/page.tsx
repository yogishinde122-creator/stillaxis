import type { Metadata } from "next";
import DemoShell from "@/components/demo/DemoShell";
import AutomationDemo from "@/components/demo/AutomationDemo";

export const metadata: Metadata = {
  title: "Inquiry Automation Demo | StillAxis",
  description: "See how one inquiry triggers a sheet entry, email notifications and a follow-up reminder automatically.",
};

export default function Page() {
  return (
    <DemoShell title="Inquiry Automation Demo" subtitle="See how one inquiry triggers a sheet entry, email notifications and a follow-up reminder automatically.">
      <AutomationDemo />
    </DemoShell>
  );
}
