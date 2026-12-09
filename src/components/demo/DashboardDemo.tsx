"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowUpRight, BrainCircuit, Flame, Users, Target, Percent, Zap } from "lucide-react";
import { NumberTicker, SpotlightCard } from "./fx";

const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const data: Record<string, { inq: number[]; conv: number[]; color: string }> = {
  Website: { inq: [42, 55, 61, 70, 84, 92], conv: [8, 11, 12, 15, 19, 22], color: "#818cf8" },
  Instagram: { inq: [30, 34, 45, 52, 49, 63], conv: [4, 6, 8, 10, 9, 13], color: "#e879f9" },
  WhatsApp: { inq: [20, 26, 31, 33, 41, 47], conv: [7, 9, 11, 12, 16, 18], color: "#34d399" },
};
const sources = ["All", ...Object.keys(data)];
const periods = [
  { k: "3M", n: 3 },
  { k: "6M", n: 6 },
];

const names = ["Aarav Patil", "Sneha Kulkarni", "Rohan Jadhav", "Pooja Deshmukh", "Vikram More", "Isha Joshi", "Omkar Shinde"];
const srcKeys = Object.keys(data);
const stages = ["New", "Contacted", "Demo booked"];

function Tip({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/15 bg-[#0b1020]/90 px-3 py-2 text-xs shadow-2xl backdrop-blur-xl">
      <p className="mb-1 font-semibold text-white">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="flex items-center gap-2 text-slate-300">
          <i className="h-2 w-2 rounded-full" style={{ background: p.color }} />
          {p.name}: <b className="text-white">{p.value}</b>
        </p>
      ))}
    </div>
  );
}

function Spark({ values, color }: { values: number[]; color: string }) {
  const max = Math.max(...values), min = Math.min(...values);
  const pts = values
    .map((v, i) => `${(i / (values.length - 1)) * 100},${28 - ((v - min) / (max - min || 1)) * 24}`)
    .join(" ");
  return (
    <svg viewBox="0 0 100 30" className="h-8 w-full" preserveAspectRatio="none">
      <motion.polyline
        key={pts}
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9 }}
      />
    </svg>
  );
}

export default function DashboardDemo() {
  const [src, setSrc] = useState("All");
  const [n, setN] = useState(6);
  const [feed, setFeed] = useState(() =>
    [0, 1, 2].map((i) => ({ id: i, name: names[i], src: srcKeys[i % 3], stage: stages[i % 3], t: `${i + 1}m ago` })),
  );

  useEffect(() => {
    let id = 3;
    const iv = setInterval(() => {
      const k = id++;
      setFeed((f) => [
        { id: k, name: names[k % names.length], src: srcKeys[k % 3], stage: "New", t: "just now" },
        ...f.slice(0, 4),
      ]);
    }, 3800);
    return () => clearInterval(iv);
  }, []);

  const d = useMemo(() => {
    const keys = src === "All" ? srcKeys : [src];
    const sum = (f: "inq" | "conv") => months.map((_, i) => keys.reduce((a, k) => a + data[k][f][i], 0));
    const inq = sum("inq").slice(-n), conv = sum("conv").slice(-n), labels = months.slice(-n);
    const rows = labels.map((m, i) => ({ m, Inquiries: inq[i], Converted: conv[i] }));
    const ti = inq.reduce((a, b) => a + b, 0), tc = conv.reduce((a, b) => a + b, 0);
    const rate = ti ? (tc / ti) * 100 : 0;
    const prevRate = conv[0] / inq[0] * 100;
    const lastRate = conv[conv.length - 1] / inq[inq.length - 1] * 100;
    const mix = srcKeys.map((k) => ({
      name: k,
      value: data[k].inq.slice(-n).reduce((a, b) => a + b, 0),
      color: data[k].color,
    }));
    const best = [...mix].sort((a, b) => b.value - a.value)[0];
    const growth = ((inq[inq.length - 1] - inq[0]) / inq[0]) * 100;
    return { inq, conv, rows, ti, tc, rate, mix, best, growth, rateDelta: lastRate - prevRate };
  }, [src, n]);

  const insight = `Inquiries grew ${d.growth.toFixed(0)}% over this period${
    src === "All" ? `, led by ${d.best.name}` : ` on ${src}`
  }. Conversion moved ${d.rateDelta >= 0 ? "up" : "down"} ${Math.abs(d.rateDelta).toFixed(1)} pts — ${
    d.rateDelta >= 0 ? "keep the follow-up speed under 1 hour." : "review follow-up delays."
  }`;
  const [typed, setTyped] = useState("");
  useEffect(() => {
    setTyped("");
    let i = 0;
    const iv = setInterval(() => {
      i += 2;
      setTyped(insight.slice(0, i));
      if (i >= insight.length) clearInterval(iv);
    }, 18);
    return () => clearInterval(iv);
  }, [insight]);

  const kpis = [
    { l: "Inquiries", v: d.ti, I: Users, c: "#818cf8", s: d.inq },
    { l: "Converted", v: d.tc, I: Target, c: "#34d399", s: d.conv },
    { l: "Conversion rate", v: d.rate, I: Percent, c: "#e879f9", s: d.conv.map((c, i) => (c / d.inq[i]) * 100), dec: 1, suf: "%" },
    { l: "Est. revenue", v: d.tc * 4200, I: Zap, c: "#fbbf24", s: d.conv, pre: "₹" },
  ];

  const Seg = ({ items, val, set, id }: { items: { k: string; v: string | number }[]; val: string | number; set: (v: never) => void; id: string }) => (
    <div className="relative flex rounded-full border border-white/10 bg-white/5 p-1">
      {items.map((it) => (
        <button key={it.k} onClick={() => set(it.v as never)} className="relative z-10 px-3.5 py-1.5 text-xs font-semibold">
          {val === it.v && (
            <motion.span layoutId={id} className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
          )}
          <span className={val === it.v ? "text-white" : "text-slate-400"}>{it.k}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Seg id="src" val={src} set={setSrc as never} items={sources.map((s) => ({ k: s, v: s }))} />
        <Seg id="per" val={n} set={setN as never} items={periods.map((p) => ({ k: p.k, v: p.n }))} />
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div key={k.l} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <SpotlightCard className="p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-400">{k.l}</p>
                <k.I className="h-4 w-4" style={{ color: k.c }} />
              </div>
              <p className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                <NumberTicker value={k.v} decimals={k.dec ?? 0} suffix={k.suf ?? ""} prefix={k.pre ?? ""} />
              </p>
              <Spark values={k.s} color={k.c} />
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <SpotlightCard className="p-5 lg:col-span-2">
          <p className="text-sm font-bold">Inquiries vs conversions</p>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={d.rows} margin={{ left: -20, right: 6, top: 6 }}>
                <defs>
                  <linearGradient id="gI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#818cf8" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#818cf8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gC" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                <XAxis dataKey="m" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<Tip />} cursor={{ stroke: "rgba(255,255,255,0.2)" }} />
                <Area type="monotone" dataKey="Inquiries" stroke="#818cf8" strokeWidth={2.5} fill="url(#gI)" animationDuration={900} />
                <Area type="monotone" dataKey="Converted" stroke="#34d399" strokeWidth={2.5} fill="url(#gC)" animationDuration={900} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SpotlightCard>

        <SpotlightCard className="p-5" color="232,121,249">
          <p className="text-sm font-bold">Lead sources</p>
          <div className="relative mt-2 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={d.mix} dataKey="value" innerRadius={52} outerRadius={74} paddingAngle={4} stroke="none" animationDuration={900}>
                  {d.mix.map((m) => (
                    <Cell key={m.name} fill={m.color} />
                  ))}
                </Pie>
                <Tooltip content={<Tip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold">{d.mix.reduce((a, b) => a + b.value, 0)}</span>
              <span className="text-[10px] text-slate-400">total</span>
            </div>
          </div>
          <div className="mt-2 space-y-1.5">
            {d.mix.map((m) => (
              <p key={m.name} className="flex items-center justify-between text-xs text-slate-300">
                <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: m.color }} />{m.name}</span>
                <b>{m.value}</b>
              </p>
            ))}
          </div>
        </SpotlightCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <SpotlightCard className="p-5 lg:col-span-1" color="52,211,153">
          <p className="flex items-center gap-2 text-sm font-bold"><BrainCircuit className="h-4 w-4 text-indigo-300" /> AI insight</p>
          <p className="mt-3 min-h-[96px] text-sm leading-relaxed text-slate-300">
            {typed}
            <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-indigo-300 align-middle" />
          </p>
        </SpotlightCard>

        <SpotlightCard className="p-5 lg:col-span-2">
          <p className="flex items-center gap-2 text-sm font-bold">
            <Flame className="h-4 w-4 text-orange-300" /> Live lead feed
            <span className="ml-1 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">LIVE</span>
          </p>
          <ul className="mt-3 space-y-2">
            <AnimatePresence initial={false} mode="popLayout">
              {feed.map((l) => (
                <motion.li
                  key={l.id}
                  layout
                  initial={{ opacity: 0, y: -14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: data[l.src].color }}>
                    {l.name[0]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{l.name}</p>
                    <p className="text-[11px] text-slate-400">{l.src} · {l.t}</p>
                  </div>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-300">{l.stage}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </SpotlightCard>
      </div>
    </div>
  );
}
