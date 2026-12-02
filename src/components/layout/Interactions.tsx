"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * Smooth scrolling (Lenis) and a subtle cursor ring.
 * Both are skipped for reduced-motion visitors, and the cursor is skipped on touch devices.
 * The normal browser scrollbar and native cursor always stay available.
 */
export default function Interactions() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    let cleanupCursor = () => {};
    if (window.matchMedia("(pointer: fine)").matches && ring.current) {
      const el = ring.current;
      let tx = -100;
      let ty = -100;
      let x = tx;
      let y = ty;
      let crafting = 0;
      const onMove = (e: PointerEvent) => {
        tx = e.clientX;
        ty = e.clientY;
        el.style.opacity = "1";
        const interactive = (e.target as HTMLElement | null)?.closest("a, button, input, select, textarea, [role=button]");
        el.dataset.active = interactive ? "true" : "false";
      };
      const onLeave = () => (el.style.opacity = "0");
      const tick = () => {
        x += (tx - x) * 0.2;
        y += (ty - y) * 0.2;
        el.style.transform = `translate3d(${x - 18}px, ${y - 18}px, 0)`;
        crafting = requestAnimationFrame(tick);
      };
      crafting = requestAnimationFrame(tick);
      window.addEventListener("pointermove", onMove);
      document.addEventListener("pointerleave", onLeave);
      cleanupCursor = () => {
        cancelAnimationFrame(crafting);
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("pointerleave", onLeave);
      };
    }

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      cleanupCursor();
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden="true"
      data-active="false"
      className="pointer-events-none fixed left-0 top-0 z-[200] hidden h-9 w-9 rounded-full border border-sky-300/60 opacity-0 mix-blend-screen transition-[width,height,margin,background-color,opacity] duration-200 data-[active=true]:-ml-2 data-[active=true]:-mt-2 data-[active=true]:h-[52px] data-[active=true]:w-[52px] data-[active=true]:bg-sky-300/10 [@media(pointer:fine)]:block"
    />
  );
}
