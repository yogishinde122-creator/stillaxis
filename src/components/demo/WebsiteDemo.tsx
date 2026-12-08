"use client";
import { useState } from "react";
import { Monitor, Smartphone, Check } from "lucide-react";

const services = [
  { t: "Foundation Batch", d: "Concept-first classes for Class 9–10." },
  { t: "Doubt Clinic", d: "Weekly small-group doubt solving." },
  { t: "Test Series", d: "Monthly tests with performance report." },
];

export default function WebsiteDemo() {
  const [mobile, setMobile] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(phone)) return setErr("Enter a valid 10-digit mobile number.");
    setErr("");
    setSent(true);
  };

  return (
    <div>
      <div className="mb-4 flex gap-2">
        {[
          { m: false, l: "Desktop", I: Monitor },
          { m: true, l: "Mobile", I: Smartphone },
        ].map(({ m, l, I }) => (
          <button
            key={l}
            onClick={() => setMobile(m)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${
              mobile === m
                ? "border-sky-400/40 bg-sky-400/10 text-sky-300"
                : "border-white/10 text-slate-400"
            }`}
          >
            <I className="h-3.5 w-3.5" /> {l}
          </button>
        ))}
      </div>
      <div
        className={`mx-auto overflow-hidden rounded-2xl border border-white/10 bg-white text-slate-900 shadow-2xl transition-all ${
          mobile ? "max-w-[380px]" : "max-w-full"
        }`}
      >
        <div className="bg-gradient-to-r from-blue-700 to-violet-700 px-6 py-10 text-white">
          <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
            Sample business · BrightPath Classes
          </p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            Learn with clarity. Score with confidence.
          </h2>
          <p className="mt-2 max-w-md text-sm opacity-90">
            Small batches, expert teachers and weekly progress tracking.
          </p>
        </div>
        <div className={`grid gap-4 p-6 ${mobile ? "grid-cols-1" : "sm:grid-cols-3"}`}>
          {services.map((s) => (
            <div key={s.t} className="rounded-xl border border-slate-200 p-4">
              <h3 className="text-sm font-bold">{s.t}</h3>
              <p className="mt-1 text-xs text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-100 bg-slate-50 p-6">
          <h3 className="text-sm font-bold">Book a free demo class</h3>
          {sent ? (
            <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
              <Check className="h-4 w-4" /> Thanks {name}! We&apos;ll call you shortly.
            </p>
          ) : (
            <form onSubmit={submit} className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="Mobile number"
                inputMode="numeric"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
                Book now
              </button>
            </form>
          )}
          {err && <p className="mt-2 text-xs text-red-600">{err}</p>}
        </div>
      </div>
    </div>
  );
}
