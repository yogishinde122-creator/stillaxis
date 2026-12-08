"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Monitor, Smartphone, Check, Star, ArrowRight, GraduationCap, Scissors, Home, Lock, RefreshCw } from "lucide-react";
import { NumberTicker } from "./fx";

const templates = {
  coaching: {
    tab: "Coaching", Icon: GraduationCap, brand: "BrightPath Classes", url: "brightpathclasses.in",
    from: "#4f46e5", to: "#c026d3", head: "Learn with clarity. Score with confidence.", sub: "Small batches, expert teachers and weekly progress tracking.",
    cta: "Book a free demo class",
    stats: [["Students", 1200, "+"], ["Success rate", 96, "%"], ["Teachers", 18, ""]] as [string, number, string][],
    cards: [["Foundation Batch", "Concept-first classes for Class 9–10."], ["Doubt Clinic", "Weekly small-group doubt solving."], ["Test Series", "Monthly tests with a progress report."], ["Parent Updates", "Attendance & marks on WhatsApp."]],
    quote: ["My marks improved in two months — doubts get solved the same day.", "Sample parent"],
  },
  salon: {
    tab: "Salon", Icon: Scissors, brand: "Aura Studio", url: "aurastudio.in",
    from: "#db2777", to: "#f97316", head: "Look good. Feel even better.", sub: "Hair, skin and bridal packages by certified stylists.",
    cta: "Book your appointment",
    stats: [["Clients", 3400, "+"], ["Rating", 4.9, "★"], ["Stylists", 9, ""]] as [string, number, string][],
    cards: [["Hair Styling", "Cuts, colour and keratin treatments."], ["Skin Care", "Facials tailored to your skin type."], ["Bridal Packages", "Complete bridal look with trials."], ["Online Booking", "Pick a slot — no phone calls."]],
    quote: ["Booked in 30 seconds and the result was perfect.", "Sample client"],
  },
  realty: {
    tab: "Real Estate", Icon: Home, brand: "Nest Realty", url: "nestrealty.in",
    from: "#0891b2", to: "#2563eb", head: "Find a home that fits your life.", sub: "Verified listings in Pune with site visits arranged for you.",
    cta: "Schedule a site visit",
    stats: [["Listings", 420, "+"], ["Families", 860, ""], ["Cities", 3, ""]] as [string, number, string][],
    cards: [["Verified Listings", "Every property checked in person."], ["Site Visits", "We arrange visits at your time."], ["Loan Help", "Guidance with bank paperwork."], ["Legal Check", "Clear title & documents."]],
    quote: ["They found our flat in a week and handled everything.", "Sample buyer"],
  },
};
type Key = keyof typeof templates;

export default function WebsiteDemo() {
  const [key, setKey] = useState<Key>("coaching");
  const [mobile, setMobile] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const t = templates[key];
  useEffect(() => {
    if (window.innerWidth < 640) setMobile(true);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setErr("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(phone)) return setErr("Enter a valid 10-digit mobile number.");
    setErr("");
    setSent(true);
  };
  const switchTpl = (k: Key) => { setKey(k); setSent(false); setErr(""); };

  const pill = (on: boolean) =>
    `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${on ? "border-indigo-400/50 bg-indigo-400/15 text-white" : "border-white/10 text-slate-400 hover:text-white"}`;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(templates) as Key[]).map((k) => {
            const T = templates[k];
            return (
              <button key={k} onClick={() => switchTpl(k)} className={pill(key === k)}>
                <T.Icon className="h-3.5 w-3.5" /> {T.tab}
              </button>
            );
          })}
        </div>
        <div className="flex gap-2">
          <button onClick={() => setMobile(false)} className={`max-sm:hidden ${pill(!mobile)}`}><Monitor className="h-3.5 w-3.5" /> Desktop</button>
          <button onClick={() => setMobile(true)} className={pill(mobile)}><Smartphone className="h-3.5 w-3.5" /> Mobile</button>
        </div>
      </div>

      <motion.div
        layout
        transition={{ type: "spring", stiffness: 220, damping: 30 }}
        className={`mx-auto overflow-hidden border border-white/15 bg-[#0b1020] shadow-[0_30px_120px_-20px_rgba(99,102,241,0.45)] ${mobile ? "max-w-[390px] rounded-[2.2rem] p-2" : "w-full rounded-2xl"}`}
      >
        {!mobile && (
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="mx-auto flex w-full max-w-sm items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] text-slate-400">
              <Lock className="h-3 w-3" /> {t.url} <RefreshCw className="ml-auto h-3 w-3" />
            </div>
          </div>
        )}
        <div className={`h-[620px] overflow-y-auto bg-[#070b17] ${mobile ? "rounded-[1.7rem]" : ""}`}>
          <AnimatePresence mode="wait">
            <motion.div key={key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              <div className="flex items-center justify-between px-6 py-4">
                <span className="text-sm font-extrabold" style={{ color: t.to }}>{t.brand}</span>
                {!mobile && <span className="flex gap-5 text-xs text-slate-400"><span>Services</span><span>About</span><span>Contact</span></span>}
                <span className="rounded-full px-3 py-1 text-[11px] font-semibold text-white" style={{ background: `linear-gradient(90deg,${t.from},${t.to})` }}>Call</span>
              </div>

              <div className="relative overflow-hidden px-6 pb-14 pt-10 text-center">
                <div className="absolute left-1/2 top-0 h-64 w-[34rem] -translate-x-1/2 rounded-full opacity-40 blur-[90px]" style={{ background: `linear-gradient(90deg,${t.from},${t.to})` }} />
                <motion.h2 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={`relative mx-auto max-w-xl font-extrabold leading-tight tracking-tight ${mobile ? "text-3xl" : "text-5xl"}`}>
                  {t.head}
                </motion.h2>
                <p className="relative mx-auto mt-3 max-w-md text-sm text-slate-300">{t.sub}</p>
                <a href="#book" className="relative mt-6 inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lg" style={{ background: `linear-gradient(90deg,${t.from},${t.to})` }}>
                  {t.cta} <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className={`grid gap-3 px-6 ${mobile ? "grid-cols-3" : "grid-cols-3"}`}>
                {t.stats.map(([l, v, s]) => (
                  <div key={l} className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                    <p className="text-xl font-extrabold"><NumberTicker key={key + l} value={v} decimals={v % 1 ? 1 : 0} suffix={s} /></p>
                    <p className="text-[11px] text-slate-400">{l}</p>
                  </div>
                ))}
              </div>

              <div className={`grid gap-3 p-6 ${mobile ? "grid-cols-1" : "grid-cols-4"}`}>
                {t.cards.map(([h, d], i) => (
                  <motion.div key={h} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06 }} whileHover={{ y: -4 }} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg text-white" style={{ background: `linear-gradient(135deg,${t.from},${t.to})` }}>
                      <Star className="h-4 w-4" />
                    </span>
                    <h3 className="text-sm font-bold">{h}</h3>
                    <p className="mt-1 text-xs text-slate-400">{d}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mx-6 rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex gap-0.5">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />)}</div>
                <p className="mt-2 text-sm text-slate-200">“{t.quote[0]}”</p>
                <p className="mt-1 text-[11px] text-slate-500">— {t.quote[1]} (sample testimonial)</p>
              </div>

              <div id="book" className="m-6 rounded-xl p-5" style={{ background: `linear-gradient(135deg,${t.from}33,${t.to}33)`, border: "1px solid rgba(255,255,255,0.12)" }}>
                <h3 className="text-sm font-bold">{t.cta}</h3>
                {sent ? (
                  <motion.p initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-400/15 px-3 py-2 text-sm font-semibold text-emerald-300">
                    <Check className="h-4 w-4" /> Thanks {name}! We&apos;ll call you shortly.
                  </motion.p>
                ) : (
                  <form onSubmit={submit} className={`mt-3 flex gap-2 ${mobile ? "flex-col" : "flex-row"}`}>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="flex-1 rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm outline-none focus:border-white/40" />
                    <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" placeholder="Mobile number" className="flex-1 rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm outline-none focus:border-white/40" />
                    <button className="rounded-lg px-4 py-2 text-sm font-semibold text-white" style={{ background: `linear-gradient(90deg,${t.from},${t.to})` }}>Book now</button>
                  </form>
                )}
                {err && <p className="mt-2 text-xs text-red-300">{err}</p>}
              </div>
              <p className="pb-6 text-center text-[11px] text-slate-600">© {t.brand} · sample site built by StillAxis</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
