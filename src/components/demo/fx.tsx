"use client";
import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import { animate, useInView } from "framer-motion";

/** Card with a cursor-following glow + gradient hairline border. */
export function SpotlightCard({
  children,
  className = "",
  color = "99,102,241",
}: {
  children: ReactNode;
  className?: string;
  color?: string;
}) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-xl ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgba(${color},0.18), transparent 70%)`,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

/** Smoothly counts to `value` when visible and whenever it changes. */
export function NumberTicker({
  value,
  decimals = 0,
  suffix = "",
  prefix = "",
  className = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const from = useRef(0);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const c = animate(from.current, value, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = `${prefix}${v.toLocaleString("en-IN", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}${suffix}`;
      },
    });
    from.current = value;
    return () => c.stop();
  }, [value, inView, decimals, prefix, suffix]);
  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}

/** Soft animated aurora blobs used as a section background. */
export function Aurora({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -left-20 -top-24 h-72 w-72 animate-[spin_26s_linear_infinite] rounded-full bg-indigo-500/30 blur-[90px]" />
      <div className="absolute -right-16 top-10 h-72 w-72 animate-[spin_32s_linear_infinite_reverse] rounded-full bg-fuchsia-500/25 blur-[100px]" />
      <div className="absolute bottom-[-6rem] left-1/3 h-72 w-72 rounded-full bg-sky-500/25 blur-[100px]" />
    </div>
  );
}
