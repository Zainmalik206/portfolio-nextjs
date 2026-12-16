"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FolderCode, Send, Code2, Rocket, Briefcase, Award } from "lucide-react";

const roles = [
  "Full-Stack Developer",
  "React & Next.js Specialist",
  "MERN Stack Specialist",
  "UI/UX Enthusiast",
];

const coreStack = [
  { label: "React", icon: Code2 },
  { label: "TypeScript", icon: Code2 },
  { label: "Next.js", icon: Rocket },
  { label: "Express.js", icon: Briefcase },
  { label: "Node.js", icon: Rocket },
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <section className="relative min-h-[82vh] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 overflow-hidden rounded-3xl bg-white/80 border border-slate-200/90 shadow-xs">
      {/* Subtle Ambient Glows */}
      <div className="absolute -top-20 right-10 w-[380px] h-[380px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-16 w-[320px] h-[320px] bg-slate-900/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container - 2-Column Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7 text-left space-y-6">
          {/* Dark Accent Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-950 text-white text-xs sm:text-sm font-medium shadow-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-400" />
            </span>
            Available for hire &amp; freelance projects
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-950 leading-tight"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
              Zain Hassan
            </span>
          </motion.h1>

          {/* Typewriter Role */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="text-xl sm:text-2xl font-semibold text-slate-700 flex items-center gap-2 min-h-[36px]"
          >
            <span>I&apos;m a</span>
            <span className="text-blue-700 font-mono font-bold">
              {currentText}
            </span>
            <span className="animate-pulse w-0.5 h-6 bg-blue-600 inline-block" />
          </motion.div>

          {/* Short Bio */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
          >
            Passionate Full-Stack Developer specializing in MongoDB, Express.js,
            React, and Node.js. Crafting scalable web applications, modern APIs,
            and high-performance user experiences.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-slate-950 hover:bg-blue-600 shadow-md transition-all duration-200 hover:scale-[1.02]"
            >
              <FolderCode className="w-5 h-5" />
              View Projects
            </Link>

            <Link
              href="/certifications"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-900 transition-all duration-200 hover:scale-[1.02]"
            >
              <Award className="w-4 h-4 text-blue-700" />
              Certifications
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold border border-blue-200 bg-blue-50/70 hover:bg-blue-100/80 text-blue-800 transition-all duration-200 hover:scale-[1.02]"
            >
              <Send className="w-4 h-4 text-blue-700" />
              Hire Me
            </Link>
          </motion.div>

          {/* Animated Proficiency Bar + Core Stack */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="pt-5 border-t border-slate-200/80 space-y-4"
          >
            <div className="space-y-1.5 max-w-md">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-700">MERN &amp; Next.js Delivery</span>
                <span className="text-slate-950 bg-slate-200/80 px-2 py-0.5 rounded-md">
                  92%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "92%" }}
                  transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-slate-900 via-blue-600 to-indigo-600"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-700">
              {coreStack.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-1.5 hover:border-slate-900 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5 text-blue-700" />
                  {label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Clear Image with Seamless Bottom Blend & Dark Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="lg:col-span-5 flex justify-center lg:justify-end relative"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 bg-blue-500/15 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative w-full max-w-md sm:max-w-lg aspect-[4/5] flex items-end justify-center rounded-2xl overflow-hidden">
            <Image
              src="/images/hero-avatar.jpg"
              alt="Zain Hassan"
              fill
              priority
              className="object-cover object-top"
            />

            {/* Bottom Smooth Opacity Gradient */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white via-white/50 to-transparent z-10" />

            {/* Subtle Dark Floating Badge */}
            <div className="absolute bottom-5 z-20 px-4 py-2 rounded-full bg-slate-950/90 text-white border border-slate-800 backdrop-blur-md shadow-xl flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs font-medium tracking-wide">
                Full-Stack Web Developer
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
