import type { Metadata } from "next";
import DemoShell from "@/components/demo/DemoShell";
import WebsiteDemo from "@/components/demo/WebsiteDemo";

export const metadata: Metadata = {
  title: "Business Website Demo | StillAxis",
  description: "A sample responsive business website with service sections and a validated inquiry form. Switch between desktop and mobile.",
};

export default function Page() {
  return (
    <DemoShell title="Business Website Demo" subtitle="A sample responsive business website with service sections and a validated inquiry form. Switch between desktop and mobile.">
      <WebsiteDemo />
    </DemoShell>
  );
}
