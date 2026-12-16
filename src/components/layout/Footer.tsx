import React from "react";
import Link from "next/link";
import { Code2, Briefcase, Globe, Mail, FileDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

function getSocialIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("github")) return <Code2 className="w-4 h-4 text-indigo-600" />;
  if (lower.includes("linkedin")) return <Briefcase className="w-4 h-4 text-blue-600" />;
  if (lower.includes("mail") || lower.includes("email"))
    return <Mail className="w-4 h-4 text-emerald-600" />;
  return <Globe className="w-4 h-4 text-indigo-600" />;
}

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Certifications", href: "/certifications" },
  { label: "Services", href: "/services" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-indigo-100 bg-gradient-to-br from-white via-indigo-50/50 to-sky-50/70 text-slate-700">
      <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-blue-500 to-emerald-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-2.5">
            <p className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
              <span>{siteConfig.name}</span>
            </p>
            <p className="text-sm text-slate-600 leading-relaxed max-w-md">
              {siteConfig.tagline}
            </p>
            <p className="text-xs font-medium text-indigo-700 pt-1">
              {siteConfig.role} • {siteConfig.location}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-1.5 text-sm">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-slate-600 hover:text-indigo-700 font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Connect &amp; Resume
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {siteConfig.socials.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={item.name}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white text-slate-800 border border-slate-200/90 shadow-2xs hover:border-indigo-400 hover:bg-indigo-50/70 hover:text-indigo-700 transition-all"
                >
                  {getSocialIcon(item.name)}
                  <span>{item.name}</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              ))}

              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700 shadow-sm transition-all"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Resume</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-indigo-100/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </span>
          <span className="font-medium text-slate-600">
            Crafted with Next.js, Tailwind CSS &amp; Framer Motion
          </span>
        </div>
      </div>
    </footer>
  );
}
