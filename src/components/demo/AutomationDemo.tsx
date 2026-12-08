"use client";
import { useState } from "react";
import { Webhook, Table2, Mail, BellRing, Check, Loader2 } from "lucide-react";

const steps = [
  { I: Webhook, t: "Webhook received", d: "Inquiry form data arrives" },
  { I: Table2, t: "Row added to Google Sheet", d: "Lead saved with timestamp" },
  { I: Mail, t: "Email notification sent", d: "Owner + confirmation to lead" },
  { I: BellRing, t: "Follow-up reminder scheduled", d: "Reminder set for tomorrow 10 AM" },
];

export default function AutomationDemo() {
  const [name, setName] = useState("Rahul Patil");
  const [msg, setMsg] = useState("Need details about the evening batch.");
  const [done, setDone] = useState(-1);
  const [running, setRunning] = useState(false);

  const run = async () => {
    if (running) return;
    setRunning(true);
    setDone(-1);
    for (let i = 0; i < steps.length; i++) {
      await new Promise((r) => setTimeout(r, 900));
      setDone(i);
    }
    setRunning(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
        <h2 className="text-sm font-bold">1. Submit a sample inquiry</h2>
        <label className="mt-4 block text-xs text-slate-400">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm"
        />
        <label className="mt-3 block text-xs text-slate-400">Message</label>
        <textarea
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          rows={3}
          className="mt-1 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm"
        />
        <button
          onClick={run}
          disabled={running}
          className="mt-4 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-sm font-semibold text-white disabled:opacity-60"
        >
          {running ? "Running…" : "Run automation"}
        </button>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
        <h2 className="text-sm font-bold">2. Workflow runs automatically</h2>
        <ol className="mt-4 space-y-3">
          {steps.map((s, i) => {
            const ok = i <= done;
            const active = running && i === done + 1;
            return (
              <li
                key={s.t}
                className={`flex items-center gap-3 rounded-xl border p-3 transition ${
                  ok ? "border-emerald-400/30 bg-emerald-400/10" : "border-white/10"
                }`}
              >
                <s.I className="h-5 w-5 text-sky-300" />
                <div className="flex-1">
                  <p className="text-sm font-semibold">{s.t}</p>
                  <p className="text-xs text-slate-400">{s.d}</p>
                </div>
                {ok ? (
                  <Check className="h-4 w-4 text-emerald-300" />
                ) : active ? (
                  <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
                ) : null}
              </li>
            );
          })}
        </ol>
        {done === steps.length - 1 && (
          <p className="mt-4 text-xs text-emerald-300">
            Done: lead &ldquo;{name}&rdquo; captured and follow-up scheduled.
          </p>
        )}
      </div>
    </div>
  );
}
