import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Cpu,
  Terminal,
  Laptop,
} from "lucide-react";
import Hero from "@/components/sections/Hero";
import TechRoller from "@/components/sections/TechRoller";
import BackToTop from "@/components/common/BackToTop";
import { RevealBlock } from "@/components/common/MotionPrimitives";

export const revalidate = 60;

export default function HomePage() {
  return (
    <div className="w-full space-y-24 pb-16 overflow-x-hidden">
      {/* 1. Cinematic Full-Width Top Hero Banner & Introduction */}
      <div className="relative w-full">
        <Hero />
      </div>

      {/* 2. Full-Bleed Panorama Developer Atmospheric Banner */}
      <section className="relative w-full min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=2000&q=80"
            alt="Cinematic Code & Engineering Panorama"
            fill
            className="object-cover brightness-[0.35] scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-50" />
          <div className="absolute inset-0 bg-indigo-950/20 mix-blend-overlay" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white py-16">
          <RevealBlock className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/30 text-blue-300 border border-blue-400/40 backdrop-blur-md text-xs font-semibold">
              <Terminal className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span>Edge-to-Edge Engineering Stack</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white drop-shadow-md">
              Bridging Clean Architecture with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400">
                Visual Polish.
              </span>
            </h2>

            <p className="text-lg text-slate-200 font-medium leading-relaxed drop-shadow-sm max-w-2xl">
              From designing relational database schemas and API routers to choreographing
              60fps interactive animations—built end-to-end with high-performance Next.js and MERN stack.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold bg-white text-slate-950 hover:bg-blue-50 transition-all duration-300 shadow-xl hover:scale-[1.02]"
              >
                <span>Browse Full Portfolio</span>
                <ArrowRight className="w-4 h-4 text-blue-600" />
              </Link>
              <Link
                href="/certifications"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-white/10 backdrop-blur-md text-white hover:bg-white/20 border border-white/20 transition-all duration-300"
              >
                <span>View Certifications</span>
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 3. Infinite Tech Logos & Telemetry Roller */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <TechRoller />
        </RevealBlock>
      </div>

      {/* 4. Full-Width Overlapping Visual Showcase */}
      <section className="relative w-full bg-gradient-to-br from-indigo-950 via-blue-950 to-teal-950 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#93c5fd_1px,transparent_1px),linear-gradient(to_bottom,#5eead4_1px,transparent_1px)] bg-[size:32px_32px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-2xl border border-indigo-400/25">
              <Image
                src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1400&q=80"
                alt="Full-Stack Dev Environment"
                fill
                className="object-cover brightness-95 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/90 via-blue-950/25 to-transparent" />
            </div>

            <div className="absolute -bottom-6 right-4 sm:-right-6 md:right-8 max-w-md bg-gradient-to-br from-blue-600 via-indigo-600 to-indigo-700 p-6 sm:p-7 rounded-2xl shadow-2xl border border-blue-400/30">
              <div className="flex items-center gap-2 mb-3">
                <Laptop className="w-5 h-5 text-emerald-300" />
                <span className="text-xs uppercase tracking-widest font-bold text-blue-100">
                  Full-Stack Specialization
                </span>
              </div>
              <h4 className="text-lg font-extrabold text-white">
                MERN &amp; Next.js Engineering
              </h4>
              <p className="text-sm text-blue-100/90 mt-1.5 leading-relaxed">
                Developing responsive customer storefronts, interactive wallets, and multi-tenant admin dashboards with secure backend pipelines.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <Cpu className="w-3.5 h-3.5" />
                Performance &amp; Scale
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Optimized Delivery
              </h3>
              <p className="text-indigo-100/90 text-sm sm:text-base leading-relaxed">
                Focusing on responsive core web vitals, state synchronization via Redux/Context, and automated transactional workflows.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-200">React &amp; Next.js (App Router)</span>
                  <span className="text-blue-400 font-bold">92%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-indigo-950/80 overflow-hidden">
                  <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-200">Node.js, Express &amp; MongoDB</span>
                  <span className="text-blue-400 font-bold">88%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-indigo-950/80 overflow-hidden">
                  <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-200">UI Animation &amp; Motion Performance</span>
                  <span className="text-emerald-400 font-bold">90%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-indigo-950/80 overflow-hidden">
                  <div className="h-full w-[90%] rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Simple Background-Free Back to Top with Hover Animation */}
      <BackToTop />
    </div>
  );
}
