"use client";
import { useMemo, useState } from "react";

const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const data: Record<string, { inq: number[]; conv: number[] }> = {
  Website: { inq: [42, 55, 61, 70, 84, 92], conv: [8, 11, 12, 15, 19, 22] },
  Instagram: { inq: [30, 34, 45, 52, 49, 63], conv: [4, 6, 8, 10, 9, 13] },
  WhatsApp: { inq: [20, 26, 31, 33, 41, 47], conv: [7, 9, 11, 12, 16, 18] },
};
const sources = ["All", ...Object.keys(data)];
const periods = { "3 months": 3, "6 months": 6 } as const;

export default function DashboardDemo() {
  const [src, setSrc] = useState("All");
  const [per, setPer] = useState<keyof typeof periods>("6 months");

  const { inq, conv, labels } = useMemo(() => {
    const keys = src === "All" ? Object.keys(data) : [src];
    const sum = (f: "inq" | "conv") =>
      months.map((_, i) => keys.reduce((a, k) => a + data[k][f][i], 0));
    const n = periods[per];
    return {
      inq: sum("inq").slice(-n),
      conv: sum("conv").slice(-n),
      labels: months.slice(-n),
    };
  }, [src, per]);

  const totalInq = inq.reduce((a, b) => a + b, 0);
  const totalConv = conv.reduce((a, b) => a + b, 0);
  const rate = totalInq ? ((totalConv / totalInq) * 100).toFixed(1) : "0";
  const max = Math.max(...inq, 1);

  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1.5 text-xs font-semibold ${
      active ? "border-sky-400/40 bg-sky-400/10 text-sky-300" : "border-white/10 text-slate-400"
    }`;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {sources.map((s) => (
          <button key={s} onClick={() => setSrc(s)} className={chip(src === s)}>
            {s}
          </button>
        ))}
        <span className="mx-1 w-px bg-white/10" />
        {(Object.keys(periods) as (keyof typeof periods)[]).map((p) => (
          <button key={p} onClick={() => setPer(p)} className={chip(per === p)}>
            {p}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {[
          ["Total inquiries", totalInq],
          ["Converted leads", totalConv],
          ["Conversion rate", `${rate}%`],
        ].map(([l, v]) => (
          <div key={l as string} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-xs text-slate-400">{l}</p>
            <p className="mt-1 text-3xl font-extrabold">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
        <p className="text-sm font-bold">Monthly inquiries vs conversions</p>
        <div className="mt-6 flex h-56 items-end gap-3">
          {labels.map((m, i) => (
            <div key={m} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="text-[11px] text-slate-400">{inq[i]}</span>
              <div className="flex h-full w-full items-end justify-center gap-1">
                <div
                  className="w-1/2 rounded-t bg-sky-400/80 transition-all"
                  style={{ height: `${(inq[i] / max) * 100}%` }}
                />
                <div
                  className="w-1/2 rounded-t bg-emerald-400/80 transition-all"
                  style={{ height: `${(conv[i] / max) * 100}%` }}
                />
              </div>
              <span className="text-xs text-slate-300">{m}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-4 text-xs text-slate-400">
          <span><i className="mr-1 inline-block h-2 w-2 rounded-sm bg-sky-400" />Inquiries</span>
          <span><i className="mr-1 inline-block h-2 w-2 rounded-sm bg-emerald-400" />Converted</span>
        </div>
      </div>
    </div>
  );
}
