"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  Inbox,
  MessageSquareText,
  Sparkles,
  TrendingUp,
  UserPlus,
  X,
} from "lucide-react";
import { demoBusiness } from "@/config/demoBusiness";
import {
  courseNames,
  followUpMessage,
  maskPhone,
  sampleLeads,
  sources,
  stages,
  type Lead,
  type LeadSource,
  type Priority,
  type StageId,
} from "@/config/demoCrm";

const priorityStyles: Record<Priority, string> = {
  high: "bg-rose-400",
  medium: "bg-amber-400",
  low: "bg-emerald-400",
};

const sourceStyles: Record<LeadSource, string> = {
  Website: "border-blue-400/30 bg-blue-500/10 text-blue-200",
  WhatsApp: "border-emerald-400/30 bg-emerald-500/10 text-emerald-200",
  Instagram: "border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200",
  "Walk-in": "border-slate-400/30 bg-slate-500/10 text-slate-200",
};

const stageAccent: Record<StageId, string> = {
  new: "bg-blue-400",
  contacted: "bg-cyan-400",
  demo: "bg-violet-400",
  enrolled: "bg-emerald-400",
  lost: "bg-slate-500",
};

const benefits = [
  {
    icon: Inbox,
    title: "Instant capture",
    text: "Every inquiry lands in one place the moment it arrives.",
  },
  {
    icon: BellRing,
    title: "Follow-up reminders",
    text: "Leads that go quiet are flagged so nobody is forgotten.",
  },
  {
    icon: TrendingUp,
    title: "One pipeline view",
    text: "See what is new, in progress, won or lost at a glance.",
  },
];

const flow = [
  "Inquiry",
  "Auto reply",
  "Lead saved to Sheet / CRM",
  "Follow-up reminder",
];

const subscribeNoop = () => () => {};

export default function CrmDemo() {
  // true only in the browser (hydration-safe); used to render overlays outside the page wrapper
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const [leads, setLeads] = useState<Lead[]>(sampleLeads);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [dragId, setDragId] = useState<number | null>(null);
  const [overStage, setOverStage] = useState<StageId | null>(null);
  const [toast, setToast] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState(courseNames[0]);
  const [source, setSource] = useState<LeadSource>("Website");
  const [formError, setFormError] = useState("");
  const nextId = useRef(sampleLeads.length + 1);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (text: string) => {
    setToast(text);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 3500);
  };

  const stats = useMemo(() => {
    const total = leads.length;
    const enrolled = leads.filter((l) => l.stage === "enrolled").length;
    const open = leads.filter(
      (l) => l.stage === "new" || l.stage === "contacted",
    ).length;
    return {
      total,
      conversion: total ? Math.round((enrolled / total) * 100) : 0,
      open,
    };
  }, [leads]);

  const selected = leads.find((l) => l.id === selectedId) ?? null;

  const moveLead = (id: number, stage: StageId) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === id && l.stage !== stage
          ? { ...l, stage, lastContact: "Just now" }
          : l,
      ),
    );
  };

  const updateNotes = (id: number, notes: string) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, notes } : l)));
  };

  const sendFollowUp = (lead: Lead) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === lead.id
          ? {
              ...l,
              lastContact: "Just now",
              stage: l.stage === "new" ? "contacted" : l.stage,
            }
          : l,
      ),
    );
    showToast("Sample follow-up prepared. Nothing was actually sent (demo).");
  };

  const addLead = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (name.trim().length < 2)
      return setFormError("Please enter a name (at least 2 characters).");
    if (!/^[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, ""))) {
      return setFormError("Enter a valid 10-digit Indian mobile number.");
    }
    const lead: Lead = {
      id: nextId.current++,
      name: name.trim(),
      phone: maskPhone(phone),
      course,
      source,
      stage: "new",
      lastContact: "Just now",
      priority: "medium",
      notes: "",
    };
    setLeads((prev) => [lead, ...prev]);
    setName("");
    setPhone("");
    showToast(
      "Lead captured. A sample confirmation message would be sent now (demo).",
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pt-24">
      {/* Hero */}
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-200">
          <Sparkles className="h-3.5 w-3.5" /> Live Demo · Sample data
        </span>
        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
          Never lose an{" "}
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            inquiry
          </span>{" "}
          again.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-300">
          A simple lead pipeline for a fictional business ({demoBusiness.name}).
          Drag leads between stages, add a new inquiry, and see the numbers
          update live.
        </p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {benefits.map((b) => (
          <div
            key={b.title}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
          >
            <b.icon className="h-5 w-5 text-blue-300" />
            <p className="mt-2 text-sm font-semibold text-white">{b.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {b.text}
            </p>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-3 gap-3" aria-live="polite">
        {[
          { label: "Total leads", value: String(stats.total) },
          { label: "Conversion", value: `${stats.conversion}%` },
          { label: "Awaiting follow-up", value: String(stats.open) },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-white/10 bg-white/[0.05] p-4"
          >
            <p className="text-2xl font-bold text-white sm:text-3xl">
              {s.value}
            </p>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Capture form */}
      <form
        onSubmit={addLead}
        className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5"
        aria-label="Capture a new lead"
      >
        <p className="flex items-center gap-2 text-sm font-semibold text-white">
          <UserPlus className="h-4 w-4 text-blue-300" /> Capture a new lead
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.4fr_1fr_auto]">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            aria-label="Name"
            maxLength={60}
            className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile (10 digits)"
            aria-label="Mobile number"
            inputMode="numeric"
            maxLength={14}
            className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
          />
          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            aria-label="Course"
            className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-white focus:border-blue-400 focus:outline-none"
          >
            {courseNames.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value as LeadSource)}
            aria-label="Source"
            className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-sm text-white focus:border-blue-400 focus:outline-none"
          >
            {sources.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Add lead
          </button>
        </div>
        {formError && (
          <p role="alert" className="mt-2 text-xs text-rose-300">
            {formError}
          </p>
        )}
      </form>

      {/* Pipeline board */}
      <div className="mt-6 -mx-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
        <div className="grid min-w-[1100px] grid-cols-5 gap-3">
          {stages.map((stage) => {
            const stageLeads = leads.filter((l) => l.stage === stage.id);
            const isOver = overStage === stage.id && dragId !== null;
            return (
              <section
                key={stage.id}
                aria-label={`${stage.label} column`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setOverStage(stage.id);
                }}
                onDragLeave={() =>
                  setOverStage((s) => (s === stage.id ? null : s))
                }
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragId !== null) moveLead(dragId, stage.id);
                  setDragId(null);
                  setOverStage(null);
                }}
                className={`rounded-2xl border p-3 transition-colors ${
                  isOver
                    ? "border-blue-400/60 bg-blue-500/10"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <header className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-white">
                      <span
                        className={`h-2 w-2 rounded-full ${stageAccent[stage.id]}`}
                      />
                      {stage.label}
                    </p>
                    <p className="text-[11px] text-slate-500">{stage.hint}</p>
                  </div>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs font-semibold text-slate-200">
                    {stageLeads.length}
                  </span>
                </header>

                <ul className="min-h-[120px] space-y-2">
                  <AnimatePresence initial={false}>
                    {stageLeads.map((lead) => (
                      <motion.li
                        key={lead.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <button
                          type="button"
                          draggable
                          onDragStart={() => setDragId(lead.id)}
                          onDragEnd={() => {
                            setDragId(null);
                            setOverStage(null);
                          }}
                          onClick={() => setSelectedId(lead.id)}
                          aria-label={`Open ${lead.name}`}
                          className={`w-full cursor-grab rounded-xl border border-white/10 bg-slate-900/80 p-3 text-left transition hover:border-blue-400/40 active:cursor-grabbing ${
                            dragId === lead.id ? "opacity-40" : ""
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold text-white">
                              {lead.name}
                            </p>
                            <span
                              className={`mt-1 h-2 w-2 shrink-0 rounded-full ${priorityStyles[lead.priority]}`}
                              title={`${lead.priority} priority`}
                            />
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                            {lead.course}
                          </p>
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${sourceStyles[lead.source]}`}
                            >
                              {lead.source}
                            </span>
                            <span className="text-[10px] text-slate-500">
                              {lead.lastContact}
                            </span>
                          </div>
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </section>
            );
          })}
        </div>
      </div>
      <p className="mt-1 text-xs text-slate-500">
        Tip: drag a card to another column, or tap a card to move it and preview
        a follow-up message.
      </p>

      {/* How it works */}
      <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
          How it fits together
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-200">
          {flow.map((step, i) => (
            <span key={step} className="flex items-center gap-2">
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1">
                {step}
              </span>
              {i < flow.length - 1 && <span className="text-slate-500">→</span>}
            </span>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-400">
          In this demo, nothing is saved or sent. In a live setup, leads are
          saved to your database or Google Sheet and confirmations and reminders
          are sent automatically.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/start-a-project"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:opacity-90"
        >
          Get a Quote <ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          All demos
        </Link>
      </div>
      <p className="mt-6 text-xs text-slate-500">
        {demoBusiness.name} is a fictional sample business. All names, numbers
        and messages shown are sample data.
      </p>

      {isClient &&
        createPortal(
          <>
            {/* Lead detail panel */}
            <AnimatePresence>
              {selected && (
                <>
                  <motion.div
                    className="fixed inset-0 z-[90] bg-black/60"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedId(null)}
                  />
                  <motion.aside
                    role="dialog"
                    aria-label={`Lead details: ${selected.name}`}
                    className="fixed inset-x-0 bottom-0 z-[100] max-h-[88vh] overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0b1226] p-5 shadow-2xl sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-[400px] sm:rounded-none sm:rounded-l-3xl"
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 40, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-lg font-bold text-white">
                          {selected.name}
                        </h2>
                        <p className="text-sm text-slate-400">
                          {selected.phone}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedId(null)}
                        aria-label="Close"
                        className="rounded-full p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    <p className="mt-3 text-sm text-slate-300">
                      {selected.course}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${sourceStyles[selected.source]}`}
                      >
                        {selected.source}
                      </span>
                      <span className="text-xs text-slate-500">
                        Last contact: {selected.lastContact}
                      </span>
                    </div>

                    <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Move to stage
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {stages.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => moveLead(selected.id, s.id)}
                          aria-pressed={selected.stage === s.id}
                          className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                            selected.stage === s.id
                              ? "border-blue-400 bg-blue-500/20 text-white"
                              : "border-white/10 text-slate-300 hover:bg-white/10"
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>

                    <label
                      htmlFor="crm-notes"
                      className="mt-5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
                    >
                      Notes
                    </label>
                    <textarea
                      id="crm-notes"
                      value={selected.notes}
                      onChange={(e) => updateNotes(selected.id, e.target.value)}
                      rows={3}
                      maxLength={300}
                      placeholder="Add a note (kept only in this browser tab)"
                      className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-slate-950/60 p-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                    />

                    <p className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                      <MessageSquareText className="h-4 w-4" /> Follow-up
                      message preview
                    </p>
                    <div className="mt-2 rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-3 text-sm leading-relaxed text-emerald-50">
                      {followUpMessage(selected)}
                    </div>
                    <button
                      type="button"
                      onClick={() => sendFollowUp(selected)}
                      className="mt-3 w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                      Send follow-up (demo)
                    </button>
                    <p className="mt-2 text-[11px] text-slate-500">
                      Demo only: no message is sent.
                    </p>
                  </motion.aside>
                </>
              )}
            </AnimatePresence>

            {/* Toast */}
            <div
              aria-live="polite"
              className="pointer-events-none fixed inset-x-0 bottom-5 z-[110] flex justify-center px-4"
            >
              <AnimatePresence>
                {toast && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-[#06281f] px-4 py-2.5 text-sm text-emerald-100 shadow-xl"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" /> {toast}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>,
          document.body,
        )}
    </div>
  );
}
