"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050816] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      {/* Live Moving 3D-Feel Animated Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Moving Blue Glow Orb */}
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 50, 0],
            scale: [1, 1.2, 0.95, 1],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-blue-600/25 blur-[120px]"
        />
        {/* Moving Violet Glow Orb */}
        <motion.div
          animate={{
            x: [0, -90, 50, 0],
            y: [0, 70, -50, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-24 bottom-10 h-[460px] w-[460px] rounded-full bg-violet-600/25 blur-[130px]"
        />
        {/* Subtle Tech Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.18) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  );
}