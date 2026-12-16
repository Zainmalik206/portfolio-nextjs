"use server";

import { connectDB } from "@/lib/db";
import Project from "@/models/Project";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { isAdmin } from "@/lib/auth";

async function requireAdmin() {
  if (!isAdmin((await headers()).get("authorization"))) throw new Error("Unauthorized");
}

// 1. CREATE Project
export async function createProject(formData: FormData) {
  await requireAdmin();
  await connectDB();

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const tags = (formData.get("tags") as string).split(",").map((t) => t.trim());
  const liveUrl = formData.get("liveUrl") as string;
  const githubUrl = formData.get("githubUrl") as string;
  const slug = title.toLowerCase().replace(/ /g, "-");

  await Project.create({
    title,
    slug,
    description,
    tags,
    liveUrl,
    githubUrl,
  });

  revalidatePath("/projects");
  revalidatePath("/");
}

// 2. DELETE Project
export async function deleteProject(projectId: string) {
  await requireAdmin();
  await connectDB();
  await Project.findByIdAndDelete(projectId);

  revalidatePath("/projects");
  revalidatePath("/");
}

// 3. READ Projects
export async function getProjects() {
  await connectDB();
  return await Project.find().sort({ createdAt: -1 }).lean();
}