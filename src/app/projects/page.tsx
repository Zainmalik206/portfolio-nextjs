import React from "react";
import { Sparkles } from "lucide-react";
import ProjectsClient from "./ProjectsClient";
import { getProjects } from "@/actions/projectActions";
import { projectsData } from "@/data/projects";

export const revalidate = 60;

export default async function ProjectsPage() {
  let dbProjects: any[] = [];

  try {
    const res = await getProjects();
    if (Array.isArray(res) && res.length > 0) {
      dbProjects = JSON.parse(JSON.stringify(res));
    }
  } catch {
    dbProjects = [];
  }

  const initialProjects = dbProjects.length > 0 ? dbProjects : projectsData;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-3 border-b border-slate-200 pb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950 text-white text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>Selected Builds</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950">
          My <span className="text-indigo-600">Projects</span>
        </h1>

        <p className="text-slate-600 max-w-2xl text-base leading-relaxed">
          Full-stack web applications, storefronts, dashboards, and cloud
          integrations built with modern JavaScript and TypeScript.
        </p>
      </div>

      <ProjectsClient projects={initialProjects} />
    </div>
  );
}
