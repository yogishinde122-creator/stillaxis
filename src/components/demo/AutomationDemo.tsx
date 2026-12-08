"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Webhook, BrainCircuit, Table2, Mail, MessageCircle, CalendarClock, Check, Loader2, Play, RotateCcw, Terminal } from "lucide-react";
import { SpotlightCard } from "./fx";

type Log = { t: string; level: "info" | "ok"; text: string };

const nodes = [
  { I: Webhook, t: "Webhook trigger", d: "POST /inquiry received", c: "#818cf8", ms: 42 },
  { I: BrainCircuit, t: "AI lead scoring", d: "Classifies intent & priority", c: "#e879f9", ms: 680 },
  { I: Table2, t: "Google Sheets", d: "Append lead row", c: "#34d399", ms: 310 },
  { I: Mail, t: "Email (Resend)", d: "Owner alert + auto-reply", c: "#38bdf8", ms: 450 },
  { I: MessageCircle, t: "WhatsApp alert", d: "Notify owner instantly", c: "#4ade80", ms: 380 },
  { I: CalendarClock, t: "Follow-up reminder", d: "Scheduled tomorrow 10:00", c: "#fbbf24", ms: 120 },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const stamp = () => new Date().toLocaleTimeString("en-GB");

export default function AutomationDemo() {
  const [name, setName] = useState("Rahul Patil");
  const [phone, setPhone] = useState("9876543210");
  const [msg, setMsg] = useState("Need admission details, want to join this week.");
  const [done, setDone] = useState(-1);
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState<Log[]>([]);
  const [score, setScore] = useState<{ label: string; n: number } | null>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const push = (l: Omit<Log, "t">) => {
    setLogs((x) => [...x, { ...l, t: stamp() }]);
    setTimeout(() => logRef.current?.scrollTo({ top: 9999, behavior: "smooth" }), 30);
  };

  const run = async () => {
    if (running) return;
    setRunning(true);
    setDone(-1);
    setScore(null);
    setLogs([]);
    const hot = /urgent|today|week|buy|price|admission|book|join/i.test(msg);
    const s = { label: hot ? "HOT" : "WARM", n: hot ? 92 : 64 };
    push({ level: "info", text: `workflow started · payload { name: "${name}", phone: "${phone}" }` });
    for (let i = 0; i < nodes.length; i++) {
      await sleep(i === 0 ? 400 : 650);
      setDone(i);
      const extra =
        i === 1 ? ` → priority ${s.label} (${s.n}/100)` : i === 2 ? " → row #" + (128 + Math.floor(Math.random() * 20)) : i === 3 ? " → 2 emails queued" : i === 4 ? " → message delivered" : "";
      if (i === 1) setScore(s);
      push({ level: "ok", text: `${nodes[i].t} ✓ ${nodes[i].ms}ms${extra}` });
    }
    await sleep(300);
    push({ level: "info", text: "workflow finished · total 1.98s" });
    setRunning(false);
  };

  const reset = () => {
    setDone(-1);
    setLogs([]);
    setScore(null);
  };

  const input = "mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/20";

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr_1.2fr]">
      <SpotlightCard className="p-5">
        <p className="text-sm font-bold">1 · Submit a sample inquiry</p>
        <label className="mt-4 block text-xs text-slate-400">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className={input} />
        <label className="mt-3 block text-xs text-slate-400">Mobile</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} className={input} />
        <label className="mt-3 block text-xs text-slate-400">Message</label>
        <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={3} className={input} />
        <div className="mt-4 flex gap-2">
          <button
            onClick={run}
            disabled={running}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:brightness-110 disabled:opacity-60"
          >
            {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            {running ? "Running…" : "Run automation"}
          </button>
          <button onClick={reset} disabled={running} className="rounded-xl border border-white/10 px-3 text-slate-300 transition hover:bg-white/5 disabled:opacity-50" aria-label="Reset">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
        <AnimatePresence>
          {score && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`mt-4 rounded-xl border p-3 text-sm ${score.label === "HOT" ? "border-orange-400/30 bg-orange-400/10 text-orange-200" : "border-sky-400/30 bg-sky-400/10 text-sky-200"}`}
            >
              AI scored this lead <b>{score.label}</b> · {score.n}/100
            </motion.div>
          )}
        </AnimatePresence>
      </SpotlightCard>

      <SpotlightCard className="p-5" color="52,211,153">
        <p className="text-sm font-bold">2 · Workflow runs automatically</p>
        <ol className="relative mt-5">
          <div className="absolute bottom-5 left-[19px] top-5 w-px bg-white/10" />
          <motion.div
            className="absolute left-[19px] top-5 w-px origin-top bg-gradient-to-b from-indigo-400 via-fuchsia-400 to-emerald-400"
            style={{ bottom: 20 }}
            animate={{ scaleY: done < 0 ? 0 : (done + 1) / nodes.length }}
            transition={{ duration: 0.5 }}
          />
          {nodes.map((n, i) => {
            const ok = i <= done;
            const active = running && i === done + 1;
            return (
              <li key={n.t} className="relative flex items-center gap-3 py-2">
                <motion.span
                  animate={{ scale: active ? [1, 1.12, 1] : 1, boxShadow: ok ? `0 0 22px ${n.c}55` : "0 0 0 transparent" }}
                  transition={{ repeat: active ? Infinity : 0, duration: 1 }}
                  className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-[#0b1020]"
                  style={{ borderColor: ok || active ? n.c : "rgba(255,255,255,0.1)" }}
                >
                  <n.I className="h-[18px] w-[18px]" style={{ color: ok || active ? n.c : "#64748b" }} />
                </motion.span>
                <div className="min-w-0 flex-1">
                  <p className={`text-sm font-semibold ${ok ? "text-white" : "text-slate-400"}`}>{n.t}</p>
                  <p className="text-[11px] text-slate-500">{n.d}</p>
                </div>
                {ok ? (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-1 text-[11px] text-emerald-300">
                    {n.ms}ms <Check className="h-4 w-4" />
                  </motion.span>
                ) : active ? (
                  <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
                ) : null}
              </li>
            );
          })}
        </ol>
      </SpotlightCard>

      <SpotlightCard className="p-0" color="56,189,248">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <Terminal className="ml-2 h-3.5 w-3.5 text-slate-400" />
          <span className="text-xs text-slate-400">execution log</span>
        </div>
        <div ref={logRef} className="h-[360px] space-y-1.5 overflow-auto p-4 font-mono text-[12px] leading-relaxed">
          {logs.length === 0 && <p className="text-slate-500">$ waiting for an inquiry… press “Run automation”</p>}
          {logs.map((l, i) => (
            <motion.p key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={l.level === "ok" ? "text-emerald-300" : "text-slate-300"}>
              <span className="text-slate-500">[{l.t}]</span> {l.text}
            </motion.p>
          ))}
        </div>
      </SpotlightCard>
    </div>
  );
}
