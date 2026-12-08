import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function DemoShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#050816] text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-[460px] w-[460px] rounded-full bg-blue-600/25 blur-[130px]" />
        <div className="absolute -right-24 bottom-0 h-[500px] w-[500px] rounded-full bg-violet-600/25 blur-[140px]" />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-indigo-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All demos
        </Link>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">{subtitle}</p>
        <p className="mt-2 text-xs text-amber-300/80">
          Sample data only — nothing is stored or sent.
        </p>
        <div className="mt-8">{children}</div>
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm text-slate-300">
          Want this for your business?{" "}
          <Link href="/start-a-project" className="font-semibold text-sky-300 hover:text-indigo-300">
            Start a project →
          </Link>
        </div>
      </div>
    </div>
  );
}
