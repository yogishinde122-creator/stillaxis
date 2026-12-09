import type { Metadata } from "next";
import DemoShell from "@/components/demo/DemoShell";
import DashboardDemo from "@/components/demo/DashboardDemo";

export const metadata: Metadata = {
  title: "Business Dashboard Demo | StillAxis",
  description: "An interactive KPI dashboard with source and period filters, built from sample inquiry data.",
};

export default function Page() {
  return (
    <DemoShell title="Business Dashboard Demo" subtitle="An interactive KPI dashboard with source and period filters, built from sample inquiry data.">
      <DashboardDemo />
    </DemoShell>
  );
}
