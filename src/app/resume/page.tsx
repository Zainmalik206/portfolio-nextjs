import React from "react";
import Link from "next/link";
import {
  Download,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Mail,
  Globe,
  MapPin,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  experiencesData,
  educationData,
  certificationsData,
} from "@/data/experience";
import { RevealBlock, AnimatedMetricBar } from "@/components/common/MotionPrimitives";

const RESUME_PDF_PATH = "/flies/res.pdf";

function SocialIcon({ name }: { name: string }) {
  const lower = name.toLowerCase();
  if (lower.includes("github")) return <Code2 className="w-4 h-4 text-indigo-600" />;
  if (lower.includes("linkedin")) return <Briefcase className="w-4 h-4 text-blue-600" />;
  if (lower.includes("mail") || lower.includes("email"))
    return <Mail className="w-4 h-4 text-emerald-600" />;
  return <Globe className="w-4 h-4 text-indigo-600" />;
}

export default function ResumePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Top CV Header Card (Light Gradient Aesthetic) */}
      <RevealBlock className="rounded-3xl bg-gradient-to-br from-white via-indigo-50/50 to-emerald-50/35 border border-slate-200/90 p-7 sm:p-10 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-indigo-600/10 text-indigo-700 border border-indigo-200/80">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Curriculum Vitae &amp; Profile</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
              {siteConfig.name}
            </h1>

            <p className="text-base sm:text-lg font-semibold text-indigo-700">
              {siteConfig.role}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>{siteConfig.location}</span>
              </span>

              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-indigo-700 transition-colors"
              >
                <Mail className="w-4 h-4 text-indigo-600" />
                <span>{siteConfig.email}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RESUME_PDF_PATH}
              download="Zain_Hassan_Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white transition-all shadow-md hover:shadow-lg"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-white text-slate-900 border border-slate-300 hover:border-indigo-500 hover:text-indigo-700 transition-colors"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Social & Contact Strip */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap gap-3">
          {siteConfig.socials.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white text-slate-800 border border-slate-200/90 hover:border-indigo-400 hover:bg-indigo-50/50 transition-all shadow-2xs"
            >
              <SocialIcon name={item.name} />
              <span>{item.name}:</span>
              <span className="text-indigo-700 font-bold">{item.handle}</span>
            </a>
          ))}
        </div>
      </RevealBlock>

      {/* Main Two-Column Resume Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Experience & Education */}
        <div className="lg:col-span-8 space-y-10">
          {/* Experience */}
          <section className="space-y-5">
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3">
              <Briefcase className="w-5 h-5 text-indigo-600" />
              <h2 className="text-2xl font-extrabold text-slate-950">
                Experience
              </h2>
            </div>

            <div className="space-y-5">
              {experiencesData.map((exp) => (
                <RevealBlock
                  key={`${exp.company}-${exp.role}`}
                  className="rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-300 p-6 shadow-xs transition-colors space-y-3.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-950">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-indigo-700">
                        {exp.company} • {exp.location}
                      </p>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/70 w-fit">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-600 leading-relaxed">
                    {exp.description.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-50 text-slate-800 border border-slate-200/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </RevealBlock>
              ))}
            </div>
          </section>

          {/* Education (Single Source of Truth) */}
          <section className="space-y-5">
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-3">
              <GraduationCap className="w-5 h-5 text-emerald-600" />
              <h2 className="text-2xl font-extrabold text-slate-950">
                Education
              </h2>
            </div>

            <div className="space-y-5">
              {educationData.map((edu) => (
                <RevealBlock
                  key={edu.institution}
                  className="rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-300 p-6 shadow-xs transition-colors space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-950">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-semibold text-emerald-700">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 w-fit">
                      {edu.period}
                    </span>
                  </div>

                  <ul className="list-disc list-inside space-y-1 text-sm text-slate-600 leading-relaxed">
                    {edu.details.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </RevealBlock>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Stack Proficiency & Certifications */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-xs space-y-4">
            <h3 className="text-base font-extrabold text-slate-950">
              Stack Proficiency
            </h3>
            <AnimatedMetricBar label="React & Next.js" value={92} />
            <AnimatedMetricBar label="Node.js & Express" value={88} />
            <AnimatedMetricBar label="MongoDB & APIs" value={87} />
            <AnimatedMetricBar label="Tailwind & Motion" value={90} />
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-indigo-50/80 via-white to-emerald-50/60 border border-slate-200/90 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-600" />
                <h3 className="text-base font-extrabold text-slate-950">
                  Certifications &amp; LOR
                </h3>
              </div>
              <Link
                href="/certifications"
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline"
              >
                View all →
              </Link>
            </div>

            <div className="space-y-3">
              {certificationsData.map((cert) => (
                <div
                  key={cert.id ?? cert.title}
                  className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs"
                >
                  <p className="text-sm font-bold text-slate-900">
                    {cert.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {cert.issuer} • {cert.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
