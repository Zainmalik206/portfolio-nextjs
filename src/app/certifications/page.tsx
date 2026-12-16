"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Eye,
  X,
  ShieldCheck,
  ExternalLink,
  FileText,
  Copy,
  Check,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { certificationsData } from "@/data/experience";
import { Certification } from "@/types";

type FilterType = "all" | "certificates" | "recommendation";

function isRecommendation(cert: Certification) {
  return (
    cert.id.toLowerCase().includes("recom") ||
    cert.title.toLowerCase().includes("recommendation")
  );
}

export default function CertificationsPage() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (filter === "recommendation") {
      return certificationsData.filter((item) => isRecommendation(item));
    }
    if (filter === "certificates") {
      return certificationsData.filter((item) => !isRecommendation(item));
    }
    return certificationsData;
  }, [filter]);

  const handleCopyId = (id: string) => {
    navigator.clipboard?.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const tabs: { key: FilterType; label: string; count: number }[] = [
    { key: "all", label: "All Credentials", count: certificationsData.length },
    {
      key: "certificates",
      label: "Certificates",
      count: certificationsData.filter((c) => !isRecommendation(c)).length,
    },
    {
      key: "recommendation",
      label: "Recommendation",
      count: certificationsData.filter((c) => isRecommendation(c)).length,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header & Summary Card */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="rounded-3xl bg-gradient-to-br from-white via-indigo-50/40 to-emerald-50/30 border border-slate-200/90 p-6 sm:p-10 shadow-xs"
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-600/10 text-indigo-700 border border-indigo-200/80 text-xs font-bold tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verified Credentials &amp; Endorsements</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Certifications &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-emerald-600">
                Recommendations
              </span>
            </h1>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Documentation of full-stack MERN development milestones,
              internship completion, and leadership endorsement across recent
              engineering work.
            </p>
          </div>

          {/* Compact Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-3 lg:min-w-[230px]">
            <div className="rounded-2xl bg-white/90 border border-slate-200/80 px-4 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Total Records
              </p>
              <p className="text-xl font-extrabold text-slate-900 mt-0.5">
                0{certificationsData.length}
              </p>
            </div>

            <Link
              href="/resume"
              className="group rounded-2xl bg-white/90 hover:bg-indigo-600 border border-slate-200/80 hover:border-indigo-600 px-4 py-3 transition-all duration-200 flex items-center justify-between"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 group-hover:text-indigo-100">
                  Full Background
                </p>
                <p className="text-sm font-bold text-slate-900 group-hover:text-white mt-0.5">
                  View Resume
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-indigo-600 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-slate-100/90 border border-slate-200/70">
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  active ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="certActiveTab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-white shadow-xs border border-slate-200/80"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[11px] ${
                      active
                        ? "bg-indigo-50 text-indigo-700"
                        : "bg-slate-200/70 text-slate-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Click any preview to inspect in full view</span>
        </p>
      </div>

      {/* Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((cert, index) => {
            const isLor = isRecommendation(cert);

            return (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: "easeOut",
                }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Image Preview Box */}
                  <div
                    onClick={() => setSelectedCert(cert)}
                    className={`relative h-56 w-full overflow-hidden cursor-pointer border-b border-slate-100 ${
                      isLor ? "bg-slate-50 p-3" : "bg-indigo-50/40"
                    }`}
                  >
                    {cert.image ? (
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                          isLor
                            ? "object-contain rounded-lg bg-white shadow-2xs"
                            : "object-cover"
                        }`}
                      />
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                        <Award className="w-10 h-10 text-indigo-500" />
                        <span className="text-xs font-medium">No Preview</span>
                      </div>
                    )}

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-2xs ${
                          isLor
                            ? "bg-emerald-600 text-white"
                            : "bg-indigo-600 text-white"
                        }`}
                      >
                        {isLor ? (
                          <FileText className="w-3 h-3" />
                        ) : (
                          <Award className="w-3 h-3" />
                        )}
                        <span>{isLor ? "Endorsement" : "Certificate"}</span>
                      </span>
                    </div>

                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-slate-800 border border-slate-200/90 shadow-2xs">
                      {cert.date}
                    </span>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-900/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-slate-900 text-xs font-bold shadow-lg">
                        <Eye className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Inspect Document</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 space-y-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                      {cert.issuer}
                    </p>

                    <h2 className="text-lg font-extrabold text-slate-900 leading-snug group-hover:text-indigo-700 transition-colors">
                      {cert.title}
                    </h2>

                    {cert.credentialId && (
                      <div className="flex items-center justify-between gap-2 pt-1 rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2">
                        <span className="text-[11px] font-mono text-slate-600 truncate">
                          ID: {cert.credentialId}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyId(cert.credentialId!)}
                          aria-label="Copy Credential ID"
                          className="text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer shrink-0"
                        >
                          {copiedId === cert.credentialId ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer shadow-2xs"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-indigo-600 transition-colors"
                    >
                      <span>Profile / Verify</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 px-6 py-4 bg-gradient-to-r from-indigo-50/80 via-white to-emerald-50/60 border-b border-slate-200">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                    {selectedCert.issuer} • {selectedCert.date}
                  </p>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                    {selectedCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {selectedCert.credentialId && (
                    <button
                      type="button"
                      onClick={() => handleCopyId(selectedCert.credentialId!)}
                      className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-700 cursor-pointer"
                    >
                      {copiedId === selectedCert.credentialId ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied ID</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{selectedCert.credentialId}</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close modal"
                    className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="bg-slate-100/80 p-4 sm:p-7 flex items-center justify-center max-h-[75vh] overflow-auto">
                {selectedCert.image ? (
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="max-h-[65vh] w-auto rounded-xl shadow-md border border-slate-200 bg-white object-contain"
                  />
                ) : (
                  <div className="py-14 text-center text-slate-500 text-sm">
                    Image preview unavailable.
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
function isRecommendation(cert: Certification) {
  return (
    (cert.id?.toLowerCase().includes("recom") ?? false) ||
    cert.title.toLowerCase().includes("recommendation")
  );
}
