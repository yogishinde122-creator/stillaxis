"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock,
  Languages,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  UserRound,
  Workflow,
} from "lucide-react";
import {
  demoBusiness,
  demoLanguages,
  demoUi,
  type DemoCourseId,
  type DemoLang,
} from "@/config/demoBusiness";

type ChatMessage = { id: number; role: "user" | "assistant"; content: string };
type Panel = null | "form" | "human" | "success";
type Mode = null | "ai" | "demo";

const features = [
  { icon: Clock, title: "Replies 24/7", text: "Answers student and parent questions instantly, even at midnight." },
  { icon: ShieldCheck, title: "Answers only from approved data", text: "No made-up fees or policies. Unknown questions go to your team." },
  { icon: Languages, title: "English, Hindi, Marathi", text: "Regional language support (Hindi and Marathi are in beta)." },
  { icon: UserRound, title: "Human handover", text: "One tap to bring your staff into the conversation." },
];

const flow = ["Question", "AI answer", "Lead captured", "Sheet / CRM"];

export default function ChatDemo() {
  const [lang, setLang] = useState<DemoLang>("en");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<Mode>(null);
  const [panel, setPanel] = useState<Panel>(null);

  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadCourse, setLeadCourse] = useState<DemoCourseId>(demoBusiness.courses[0].id);
  const [leadCallback, setLeadCallback] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);
  const ui = demoUi[lang];

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading, panel]);

  const changeLanguage = (next: DemoLang) => {
    if (next === lang) return;
    setLang(next);
    setMessages([]);
    setPanel(null);
    setMode(null);
    setFormError("");
  };

  const sendMessage = async (text: string) => {
    const content = text.trim().slice(0, 500);
    if (!content || loading) return;

    const userMsg: ChatMessage = { id: ++idRef.current, role: "user", content };
    const history = [...messages, userMsg];
    setMessages(history);
    setInput("");
    setPanel(null);
    setLoading(true);

    try {
      const res = await fetch("/api/demo/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: lang,
          messages: history.slice(-12).map(({ role, content: c }) => ({ role, content: c })),
        }),
      });
      const data = await res.json();
      const reply: string =
        res.ok && data.reply
          ? data.reply
          : data.error || "Something went wrong. Please try again.";
      if (res.ok && (data.mode === "ai" || data.mode === "demo")) setMode(data.mode);
      setMessages((prev) => [...prev, { id: ++idRef.current, role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: ++idRef.current, role: "assistant", content: "Network error. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const submitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (leadName.trim().length < 2) return setFormError(ui.invalidName);
    if (!/^[6-9]\d{9}$/.test(leadPhone.replace(/[\s-]/g, ""))) return setFormError(ui.invalidPhone);

    setSubmitting(true);
    try {
      const res = await fetch("/api/demo/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName,
          phone: leadPhone,
          course: leadCourse,
          language: lang,
          callback: leadCallback || undefined,
        }),
      });
      if (!res.ok) {
        setFormError(res.status === 429 ? "Too many requests. Try again later." : ui.invalidPhone);
        return;
      }
      setPanel("success");
    } catch {
      setFormError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const courseName = demoBusiness.courses.find((c) => c.id === leadCourse)?.name ?? "";
  const inputCls =
    "w-full rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/30";

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pt-20">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        {/* LEFT: pitch */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-blue-200"
          >
            <Sparkles className="h-3.5 w-3.5" /> Live Demo · Sample data
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl"
          >
            An AI assistant that answers
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              {" "}
              every inquiry, instantly.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300"
          >
            Try the StillAxis Smart Business Assistant on a fictional sample business. It replies
            from approved information only, captures leads and hands over to a human when needed.
          </motion.p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 + i * 0.07 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur"
              >
                <f.icon className="h-5 w-5 text-blue-400" />
                <p className="mt-2.5 text-sm font-semibold text-white">{f.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{f.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Workflow className="h-4 w-4 text-violet-400" /> How it fits together
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              {flow.map((step, i) => (
                <span key={step} className="flex items-center gap-2">
                  <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-slate-200">
                    {step}
                  </span>
                  {i < flow.length - 1 && <span className="text-slate-500">→</span>}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500">
              In this demo, leads are validated but not stored. A live setup saves them to your
              database or Google Sheet and sends confirmations.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/start-a-project"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:brightness-110"
            >
              Get a Quote <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
            >
              All demos
            </Link>
          </div>
        </div>

        {/* RIGHT: chat window */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative"
        >
          <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-blue-600/20 via-transparent to-violet-600/20 blur-2xl" />
          <div className="relative flex h-[640px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b1226]/80 shadow-2xl shadow-black/40 backdrop-blur-xl">
            {/* header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600">
                  <Bot className="h-5 w-5 text-white" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0b1226] bg-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{demoBusiness.name}</p>
                  <p className="text-[11px] text-slate-400">
                    {mode === "ai" ? (
                      <span className="text-emerald-300">● Live AI</span>
                    ) : mode === "demo" ? (
                      <span className="text-amber-300">● Demo mode (rule-based answers)</span>
                    ) : (
                      "Sample business · demo data"
                    )}
                  </p>
                </div>
              </div>
              <div
                role="group"
                aria-label="Language"
                className="flex rounded-full border border-white/10 bg-white/[0.04] p-0.5"
              >
                {demoLanguages.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => changeLanguage(l.id)}
                    aria-pressed={lang === l.id}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                      lang === l.id
                        ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* messages */}
            <div
              ref={scrollRef}
              aria-live="polite"
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              <Bubble role="assistant" content={ui.welcome} />
              {messages.map((m) => (
                <Bubble key={m.id} role={m.role} content={m.content} />
              ))}

              {loading && (
                <div className="flex items-center gap-2" role="status" aria-label={ui.typing}>
                  <div className="flex gap-1 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.07] px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                        className="h-1.5 w-1.5 rounded-full bg-slate-300"
                      />
                    ))}
                  </div>
                </div>
              )}

              <AnimatePresence mode="wait">
                {panel === "form" && (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    onSubmit={submitLead}
                    className="space-y-2.5 rounded-2xl border border-blue-400/20 bg-blue-500/[0.06] p-4"
                  >
                    <p className="text-sm font-semibold text-white">{ui.formTitle}</p>
                    <input
                      className={inputCls}
                      placeholder={ui.name}
                      aria-label={ui.name}
                      value={leadName}
                      maxLength={100}
                      onChange={(e) => setLeadName(e.target.value)}
                    />
                    <input
                      className={inputCls}
                      placeholder={ui.phone}
                      aria-label={ui.phone}
                      inputMode="numeric"
                      value={leadPhone}
                      maxLength={14}
                      onChange={(e) => setLeadPhone(e.target.value)}
                    />
                    <select
                      className={inputCls}
                      aria-label={ui.course}
                      value={leadCourse}
                      onChange={(e) => setLeadCourse(e.target.value as DemoCourseId)}
                    >
                      {demoBusiness.courses.map((c) => (
                        <option key={c.id} value={c.id} className="bg-[#0b1226]">
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      className={inputCls}
                      placeholder={ui.callback}
                      aria-label={ui.callback}
                      value={leadCallback}
                      maxLength={60}
                      onChange={(e) => setLeadCallback(e.target.value)}
                    />
                    {formError && <p className="text-xs text-rose-300">{formError}</p>}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
                    >
                      {submitting ? "..." : ui.submit}
                    </button>
                  </motion.form>
                )}

                {panel === "success" && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.07] p-4"
                  >
                    <p className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" /> {ui.success}
                    </p>
                    <dl className="mt-3 space-y-1 text-xs text-slate-300">
                      <div><dt className="inline text-slate-500">Name: </dt><dd className="inline">{leadName}</dd></div>
                      <div><dt className="inline text-slate-500">Mobile: </dt><dd className="inline">{leadPhone}</dd></div>
                      <div><dt className="inline text-slate-500">Course: </dt><dd className="inline">{courseName}</dd></div>
                      {leadCallback && (
                        <div><dt className="inline text-slate-500">Callback: </dt><dd className="inline">{leadCallback}</dd></div>
                      )}
                    </dl>
                    <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
                      Demo only: this lead was validated but not stored. In a live setup it is saved
                      to your sheet or CRM and a confirmation email/WhatsApp is triggered.
                    </p>
                  </motion.div>
                )}

                {panel === "human" && (
                  <motion.div
                    key="human"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-violet-400/25 bg-violet-500/[0.07] p-4"
                  >
                    <p className="flex items-center gap-2 text-sm font-semibold text-violet-200">
                      <Phone className="h-4 w-4" /> {ui.handoverTitle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">{ui.handoverText}</p>
                    <p className="mt-2 text-xs text-slate-200">
                      {demoBusiness.contact.phone}
                      <br />
                      {demoBusiness.contact.email}
                      <br />
                      {demoBusiness.contact.hours}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* quick actions + input */}
            <div className="border-t border-white/10 bg-white/[0.02] px-4 pb-4 pt-3">
              {messages.length === 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                  {ui.chips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => sendMessage(chip)}
                      disabled={loading}
                      className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-slate-200 transition hover:border-blue-400/40 hover:bg-blue-500/10 disabled:opacity-50"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}
              <div className="mb-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setPanel(panel === "form" ? null : "form")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-200 transition hover:bg-blue-500/20"
                >
                  <MessageSquareText className="h-3.5 w-3.5" /> {ui.leaveDetails}
                </button>
                <button
                  type="button"
                  onClick={() => setPanel(panel === "human" ? null : "human")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-200 transition hover:bg-violet-500/20"
                >
                  <UserRound className="h-3.5 w-3.5" /> {ui.talkHuman}
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={500}
                  placeholder={ui.placeholder}
                  aria-label={ui.placeholder}
                  className={inputCls}
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white transition hover:brightness-110 disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
          <p className="mt-3 text-center text-[11px] text-slate-500">
            {demoBusiness.name} is a fictional sample business. All fees, timings and contact
            details shown are sample data.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function Bubble({ role, content }: { role: "user" | "assistant"; content: string }) {
  const isUser = role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "rounded-br-md bg-gradient-to-br from-blue-600 to-violet-600 text-white"
            : "rounded-bl-md border border-white/10 bg-white/[0.07] text-slate-100"
        }`}
      >
        {content}
      </div>
    </motion.div>
  );
}
