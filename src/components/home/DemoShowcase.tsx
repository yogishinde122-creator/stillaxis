"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3, Bot, Globe, KanbanSquare, Workflow } from "lucide-react";
import { SpotlightCard, NumberTicker } from "@/components/demo/fx";

function Tile({ href, title, desc, Icon, color, children, className = "" }: {
  href: string; title: string; desc: string; Icon: React.ElementType; color: string; children: React.ReactNode; className?: string;
}) {
  return (
    <Link href={href} className={`block ${className}`}>
      <SpotlightCard className="h-full p-5 transition-transform duration-300 hover:-translate-y-1" color={color}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5">
              <Icon className="h-4 w-4" style={{ color: `rgb(${color})` }} />
            </span>
            <div>
              <h3 className="text-sm font-bold text-white">{title}</h3>
              <p className="text-xs text-slate-400">{desc}</p>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:text-white" />
        </div>
        <div className="mt-5">{children}</div>
        <p className="mt-4 text-[11px] font-semibold text-sky-300">Open live demo →</p>
      </SpotlightCard>
    </Link>
  );
}

export default function DemoShowcase() {
  const bars = [38, 55, 44, 70, 62, 86, 74, 96];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300">See it working</span>
        <h2 className="mt-2 max-w-2xl bg-gradient-to-b from-white to-slate-400 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          Don&apos;t imagine it. Try it.
        </h2>
        <p className="mt-3 max-w-xl text-sm text-slate-400">
          Five interactive demos, one for each core service. Click any tile and use it like a real product.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6">
          <Tile className="md:col-span-4" href="/demo/dashboard" title="Business Dashboard" desc="KPIs, charts & live leads" Icon={BarChart3} color="129,140,248">
            <div className="flex h-28 items-end gap-2">
              {bars.map((h, i) => (
                <motion.div key={i} initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.7 }} className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500/20 to-indigo-400" />
              ))}
            </div>
            <p className="mt-3 text-2xl font-extrabold text-white"><NumberTicker value={875} /> <span className="text-xs font-medium text-emerald-300">inquiries this period</span></p>
          </Tile>

          <Tile className="md:col-span-2" href="/demo/chatbot" title="AI Assistant" desc="Answers & captures leads" Icon={Bot} color="232,121,249">
            <div className="space-y-2 text-xs">
              <motion.div initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-fit rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2 text-slate-200">What are the batch timings?</motion.div>
              <motion.div initial={{ opacity: 0, x: 10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }} className="ml-auto w-fit rounded-2xl rounded-br-sm bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-3 py-2 text-white">Morning 7–9 and evening 6–8.</motion.div>
              <div className="flex w-fit gap-1 rounded-2xl bg-white/10 px-3 py-2">
                {[0, 1, 2].map((d) => <motion.i key={d} animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.9, delay: d * 0.15 }} className="h-1.5 w-1.5 rounded-full bg-slate-300" />)}
              </div>
            </div>
          </Tile>

          <Tile className="md:col-span-2" href="/demo/automation" title="Automation" desc="Inquiry → Sheet → Email" Icon={Workflow} color="52,211,153">
            <div className="relative flex items-center justify-between py-6">
              <div className="absolute left-3 right-3 top-1/2 h-px bg-white/15" />
              <motion.span animate={{ left: ["4%", "92%"] }} transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }} className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-emerald-300 shadow-[0_0_14px_#34d399]" />
              {[0, 1, 2, 3].map((n) => <span key={n} className="relative h-3.5 w-3.5 rounded-full border border-emerald-300/60 bg-[#0b1020]" />)}
            </div>
          </Tile>

          <Tile className="md:col-span-2" href="/demo/website" title="Business Website" desc="Premium & responsive" Icon={Globe} color="56,189,248">
            <div className="overflow-hidden rounded-lg border border-white/10 bg-black/30">
              <div className="flex gap-1 border-b border-white/10 p-1.5">{[0, 1, 2].map((n) => <i key={n} className="h-1.5 w-1.5 rounded-full bg-white/25" />)}</div>
              <div className="space-y-1.5 p-3">
                <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 2.4 }} className="h-3 w-2/3 rounded bg-sky-400/60" />
                <div className="h-2 w-1/2 rounded bg-white/15" />
                <div className="grid grid-cols-3 gap-1.5 pt-1">{[0, 1, 2].map((n) => <div key={n} className="h-8 rounded bg-white/10" />)}</div>
              </div>
            </div>
          </Tile>

          <Tile className="md:col-span-2" href="/demo/crm" title="CRM Pipeline" desc="Leads through stages" Icon={KanbanSquare} color="251,191,36">
            <div className="grid grid-cols-3 gap-2">
              {["New", "Talking", "Won"].map((c, ci) => (
                <div key={c} className="rounded-lg bg-white/5 p-1.5">
                  <p className="mb-1 text-[9px] font-semibold text-slate-400">{c}</p>
                  {Array.from({ length: 3 - ci }).map((_, n) => (
                    <motion.div key={n} initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 * (n + ci) }} className="mb-1 h-4 rounded bg-amber-300/25" />
                  ))}
                </div>
              ))}
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
