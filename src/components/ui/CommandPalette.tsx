"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CornerDownLeft, Search, Command } from "lucide-react";

const items = [
  { g: "Pages", t: "Home", h: "/" },
  { g: "Pages", t: "Services", h: "/services" },
  { g: "Pages", t: "Projects & Pricing", h: "/projects" },
  { g: "Pages", t: "Case Studies", h: "/case-studies" },
  { g: "Pages", t: "How We Work", h: "/how-we-work" },
  { g: "Pages", t: "Industries", h: "/industries" },
  { g: "Pages", t: "About", h: "/about" },
  { g: "Pages", t: "Contact", h: "/contact" },
  { g: "Live demos", t: "AI Chatbot demo", h: "/demo/chatbot" },
  { g: "Live demos", t: "CRM pipeline demo", h: "/demo/crm" },
  { g: "Live demos", t: "Automation workflow demo", h: "/demo/automation" },
  { g: "Live demos", t: "Business dashboard demo", h: "/demo/dashboard" },
  { g: "Live demos", t: "Business website demo", h: "/demo/website" },
  { g: "Action", t: "Start a project", h: "/start-a-project" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const list = useMemo(
    () => items.filter((x) => (x.t + x.g).toLowerCase().includes(q.toLowerCase())),
    [q],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setI(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const go = (h: string) => {
    setOpen(false);
    router.push(h);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open quick search"
        className="fixed bottom-5 right-5 z-[70] hidden items-center gap-2 rounded-full border border-white/15 bg-[#0b1020]/80 px-3.5 py-2 text-xs font-semibold text-slate-300 shadow-xl backdrop-blur-xl transition hover:border-indigo-400/50 hover:text-white sm:flex"
      >
        <Search className="h-3.5 w-3.5" /> Quick search
        <kbd className="flex items-center gap-0.5 rounded bg-white/10 px-1.5 py-0.5 text-[10px]">
          <Command className="h-2.5 w-2.5" />K
        </kbd>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: -16, scale: 0.97, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#0b1020]/95 shadow-[0_30px_100px_-20px_rgba(99,102,241,0.5)]"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setI(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(x + 1, list.length - 1)); }
                    if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(x - 1, 0)); }
                    if (e.key === "Enter" && list[i]) go(list[i].h);
                  }}
                  placeholder="Search pages, demos, actions…"
                  className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                />
                <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-400">Esc</kbd>
              </div>
              <ul className="max-h-80 overflow-auto p-2">
                {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-slate-500">No results</li>}
                {list.map((x, n) => (
                  <li key={x.h}>
                    <button
                      onMouseEnter={() => setI(n)}
                      onClick={() => go(x.h)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${n === i ? "bg-indigo-500/20 text-white" : "text-slate-300"}`}
                    >
                      <span>{x.t}</span>
                      <span className="flex items-center gap-2 text-[11px] text-slate-500">
                        {x.g}
                        {n === i && <CornerDownLeft className="h-3 w-3" />}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
