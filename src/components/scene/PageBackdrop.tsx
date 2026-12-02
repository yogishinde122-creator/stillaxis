"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import type { BackdropVariant } from "./BackdropScene";

const BackdropScene = dynamic(() => import("./BackdropScene"), { ssr: false });

type Mode =
  | { mode: "none" } // SSR, reduced motion, no WebGL: only the soft CSS glow
  | { mode: "3d"; particleCount: number; interactive: boolean; maxDpr: number; wide: boolean };

/** Each section of the site gets its own 3D shape, so pages feel related but not identical. */
function variantFor(path: string): BackdropVariant | null {
  if (path === "/") return null; // the home page has its own hero scene
  if (path.startsWith("/demo") || path.startsWith("/admin")) return null; // demos/admin have their own look
  if (path.startsWith("/about")) return "orbit";
  if (path.startsWith("/services")) return "network";
  if (path.startsWith("/projects") || path.startsWith("/case-studies")) return "screens";
  if (path.startsWith("/contact") || path.startsWith("/start-a-project")) return "rings";
  return "lattice";
}

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function PageBackdrop() {
  const pathname = usePathname();
  const variant = variantFor(pathname);
  const [state, setState] = useState<Mode>({ mode: "none" });
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const compute = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !hasWebGL()) return setState({ mode: "none" });
      const touch = window.matchMedia("(pointer: coarse)").matches;
      const weak = (navigator.hardwareConcurrency ?? 8) <= 4;
      const wide = window.innerWidth >= 1024;
      setState({
        mode: "3d",
        particleCount: touch || weak ? 140 : 420,
        interactive: !touch,
        maxDpr: touch || weak ? 1.25 : 1.75,
        wide,
      });
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (!variant) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* soft glow: always present, also the fallback when 3D is off */}
      <div className="absolute -right-32 top-10 h-[480px] w-[480px] rounded-full bg-sky-500/10 blur-[120px]" />
      <div className="absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[120px]" />
      {state.mode === "3d" && (
        <div className={`absolute inset-0 ${state.wide ? "opacity-100" : "opacity-50"}`}>
          <BackdropScene
            variant={variant}
            particleCount={state.particleCount}
            interactive={state.interactive}
            active={visible}
            maxDpr={state.maxDpr}
            wide={state.wide}
          />
        </div>
      )}
    </div>
  );
}
