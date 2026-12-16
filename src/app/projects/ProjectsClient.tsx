"use client";

import React, { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { Project } from "@/types";

export default function ProjectsClient({
  projects,
}: {
  projects: Project[];
}) {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const tags = useMemo(() => {
    const set = new Set<string>(["All"]);
    projects.forEach((proj) => {
      (proj.tags || []).forEach((t) => set.add(t));
    });
    return Array.from(set);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedTag === "All") return projects;
    return projects.filter((proj) => (proj.tags || []).includes(selectedTag));
  }, [projects, selectedTag]);

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                active
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-indigo-400 hover:text-indigo-700"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center text-slate-600">
          No projects found for &ldquo;{selectedTag}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project._id ?? project.id ?? project.slug ?? index}
              project={project}
              index={index}
            />
          ))}
        </div>
      )}
    </div>
  );
}
