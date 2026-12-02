"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const steps = [
  { step: "01", title: "Discover", desc: "Understand business needs and challenges before recommending any technology." },
  { step: "02", title: "Plan", desc: "Define the solution, project structure, timeline and a practical scope for your budget." },
  { step: "03", title: "Build", desc: "Develop the required websites, workflows, assistants and dashboards with clean code." },
  { step: "04", title: "Test", desc: "Validate functionality, data handling and user experience before anything goes live." },
  { step: "05", title: "Launch", desc: "Deploy the approved solution and connect it with your existing tools." },
  { step: "06", title: "Improve", desc: "Maintain and enhance the solution where agreed as your needs evolve." },
];

export default function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <section className="relative py-24 sm:py-32" aria-labelledby="process-heading">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:px-8">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
            Our Process
          </span>
          <h2 id="process-heading" className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            How We Work
          </h2>
          <p className="mt-4 max-w-md text-slate-400">
            Six clear stages from the first conversation to long-term support, so you always know
            what happens next.
          </p>
        </div>

        <div ref={ref} className="relative">
          <div className="absolute bottom-3 left-[19px] top-3 w-px bg-white/10" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-3 left-[19px] top-3 w-px origin-top bg-gradient-to-b from-sky-300 to-indigo-400"
            style={{ scaleY: fill }}
          />
          <ol className="space-y-10">
            {steps.map((s) => (
              <motion.li
                key={s.step}
                initial={{ opacity: 0.25, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex gap-6"
              >
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sky-300/50 bg-[#0A1020] text-xs font-bold text-sky-200 shadow-[0_0_24px_rgba(56,189,248,0.25)]">
                  {s.step}
                </span>
                <div className="pt-1.5">
                  <h3 className="text-xl font-bold text-white">{s.title}</h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-400">{s.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
