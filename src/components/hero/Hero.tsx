"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

type SceneEnv =
  | { mode: "none" } // SSR, reduced motion or no WebGL: static visual only
  | { mode: "3d"; particles: number; interactive: boolean; maxDpr: number };

const SERVER_ENV: SceneEnv = { mode: "none" };
let cachedEnv: SceneEnv | null = null;

function detectEnv(): SceneEnv {
  if (cachedEnv) return cachedEnv;
  try {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (reduced || !gl) {
      cachedEnv = { mode: "none" };
      return cachedEnv;
    }
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const narrow = window.innerWidth < 768;
    const weak = (navigator.hardwareConcurrency || 4) <= 4;
    cachedEnv = {
      mode: "3d",
      particles: narrow || weak ? 450 : 1400,
      interactive: !touch,
      maxDpr: narrow || weak ? 1.25 : 1.75,
    };
  } catch {
    cachedEnv = { mode: "none" };
  }
  return cachedEnv;
}

const subscribeNoop = () => () => {};

const HEADLINE = ["We", "Build", "Intelligent", "Digital", "Solutions", "That"];
const ACCENT = ["Move", "Businesses", "Forward."];

function Word({ children, delay, accent }: { children: string; delay: number; accent?: boolean }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span
        className={`inline-block ${
          accent ? "bg-gradient-to-r from-sky-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent" : ""
        }`}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const env = useSyncExternalStore(subscribeNoop, detectEnv, () => SERVER_ENV);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [ready, setReady] = useState(false);

  // Pause the render loop while the hero is off-screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="relative isolate overflow-hidden bg-[#05070D] text-slate-50"
        aria-label="Introduction"
      >
        {/* Layer 1: ambient glow + grid (also the static fallback visual) */}
        <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
          <div className="absolute right-[-10%] top-1/2 h-[620px] w-[620px] -translate-y-1/2 rounded-full bg-sky-500/20 blur-[140px] lg:right-[6%]" />
          <div className="absolute -left-24 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-600/20 blur-[130px]" />
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.25) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "radial-gradient(ellipse at 70% 50%, black 10%, transparent 70%)",
              WebkitMaskImage: "radial-gradient(ellipse at 70% 50%, black 10%, transparent 70%)",
            }}
          />
          {/* static orb: shown for reduced motion / no WebGL and while 3D loads */}
          <div
            className={`absolute right-[-8%] top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full border border-sky-400/30 transition-opacity duration-700 sm:h-[460px] sm:w-[460px] lg:right-[10%] ${
              env.mode === "3d" && ready ? "opacity-0" : "opacity-100"
            }`}
            style={{
              background:
                "radial-gradient(circle at 35% 30%, rgba(125,211,252,0.55), rgba(56,189,248,0.18) 40%, rgba(99,102,241,0.12) 70%, transparent 75%)",
              boxShadow: "0 0 120px rgba(56,189,248,0.25), inset 0 0 60px rgba(99,102,241,0.25)",
            }}
          />
        </div>

        {/* Layer 2: 3D scene */}
        {env.mode === "3d" && (
          <div
            className={`absolute inset-y-0 right-0 -z-10 w-full opacity-0 transition-opacity duration-1000 lg:w-[62%] ${
              ready ? "opacity-70 sm:opacity-90 lg:opacity-100" : ""
            }`}
            aria-hidden="true"
          >
            <HeroScene
              particleCount={env.particles}
              interactive={env.interactive}
              maxDpr={env.maxDpr}
              active={inView}
              onReady={() => setReady(true)}
            />
          </div>
        )}

        {/* Layer 3: readability gradient on the text side */}
        <div
          className="pointer-events-none absolute inset-0 -z-[5] bg-gradient-to-r from-[#05070D]/90 via-[#05070D]/55 to-transparent lg:via-[#05070D]/30"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sky-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
            Build. Automate. Grow.
          </motion.p>

          <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
            {HEADLINE.map((w, i) => (
              <span key={w + i}>
                <Word delay={0.15 + i * 0.07}>{w}</Word>{" "}
              </span>
            ))}
            {ACCENT.map((w, i) => (
              <span key={w}>
                <Word delay={0.15 + (HEADLINE.length + i) * 0.07} accent>
                  {w}
                </Word>{" "}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.95 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            From intelligent chatbots and workflow automation to modern websites and
            data-driven solutions, we help businesses solve real challenges with technology.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/services"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:shadow-sky-400/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/start-a-project"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:border-sky-300/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              Book a Consultation
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.16em] text-slate-400"
          >
            <span>7 departments</span>
            <span className="hidden h-3 w-px bg-white/20 sm:block" />
            <span>52 services</span>
            <span className="hidden h-3 w-px bg-white/20 sm:block" />
            <span>Pune, India</span>
          </motion.div>

          <ChevronDown
            className="absolute bottom-6 left-1/2 hidden h-6 w-6 -translate-x-1/2 animate-bounce text-slate-500 motion-reduce:animate-none sm:block"
            aria-hidden="true"
          />
        </div>
      </section>
    </MotionConfig>
  );
}
