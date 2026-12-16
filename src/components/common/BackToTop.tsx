
"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 flex justify-center">
      <motion.button
        type="button"
        onClick={scrollToTop}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.96 }}
        className="group inline-flex items-center gap-2.5 py-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
      >
        <span className="h-[1px] w-8 bg-slate-300 group-hover:w-12 group-hover:bg-indigo-500 transition-all duration-300" />
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-slate-300 group-hover:border-indigo-500 group-hover:text-indigo-600 transition-colors">
          <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </span>
        <span>Back to top</span>
        <span className="h-[1px] w-8 bg-slate-300 group-hover:w-12 group-hover:bg-indigo-500 transition-all duration-300" />
      </motion.button>
    </div>
  );
}
