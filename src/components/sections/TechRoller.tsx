"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Atom,
  Layers,
  FileCode2,
  Server,
  Database,
  Wind,
  Sparkles,
  Cloud,
  GitBranch,
  Terminal,
} from "lucide-react";

const techItems = [
  { name: "React.js", icon: Atom, badge: "UI" },
  { name: "Next.js", icon: Layers, badge: "SSR" },
  { name: "TypeScript", icon: FileCode2, badge: "Typed" },
  { name: "Node.js", icon: Server, badge: "Runtime" },
  { name: "Express.js", icon: Terminal, badge: "APIs" },
  { name: "MongoDB", icon: Database, badge: "NoSQL" },
  { name: "Tailwind CSS", icon: Wind, badge: "Styling" },
  { name: "Framer Motion", icon: Sparkles, badge: "Motion" },
  { name: "Cloudflare & Vercel", icon: Cloud, badge: "Edge" },
  { name: "Git & GitHub", icon: GitBranch, badge: "Workflow" },
];

export default function TechRoller() {
  const repeatedItems = [...techItems, ...techItems];

  return (
    <section className="rounded-3xl bg-slate-950 text-white border border-slate-800 p-6 sm:p-8 shadow-xl overflow-hidden space-y-6">
      {/* Top Bar with Colorful Accent */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800/90 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Stack &amp; Tooling Roller
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium">
            MERN + Next.js
          </span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-medium">
            Production Ready
          </span>
        </div>
      </div>

      {/* Continuous Horizontal Roller */}
      <div className="relative overflow-hidden py-1">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-slate-950 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-slate-950 to-transparent z-10" />

        <motion.div
          className="flex items-center gap-3.5 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, ease: "linear", repeat: Infinity }}
        >
          {repeatedItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.name}-${idx}`}
                className="group flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/60 transition-all shrink-0"
              >
                <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500/20 to-emerald-500/20 text-indigo-300 group-hover:text-emerald-300 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white leading-none">
                    {item.name}
                  </p>
                  <span className="text-[10px] font-medium text-slate-400">
                    {item.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Data / Telemetry Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
        <div className="rounded-2xl bg-slate-900/80 border border-slate-800/90 p-3.5">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">
            Core Stack
          </p>
          <p className="text-lg font-extrabold text-indigo-400 mt-0.5">
            MERN &amp; Next
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900/80 border border-slate-800/90 p-3.5">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">
            UI &amp; Motion
          </p>
          <p className="text-lg font-extrabold text-emerald-400 mt-0.5">
            60fps Smooth
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900/80 border border-slate-800/90 p-3.5">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">
            APIs &amp; Auth
          </p>
          <p className="text-lg font-extrabold text-amber-400 mt-0.5">
            REST &amp; Cloud
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900/80 border border-slate-800/90 p-3.5">
          <p className="text-[11px] uppercase tracking-wider text-slate-400">
            Deploy Edge
          </p>
          <p className="text-lg font-extrabold text-sky-400 mt-0.5">
            Vercel / CF
          </p>
        </div>
      </div>
    </section>
  );
}
