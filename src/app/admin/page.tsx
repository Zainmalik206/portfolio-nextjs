import Message from "@/models/Message";
import { getProjects, createProject, deleteProject } from "@/actions/projectActions";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const projects = await getProjects();
  const messages = await Message.find().sort({ createdAt: -1 }).limit(50).lean();

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 space-y-10">
      <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>

      <div className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900">Messages</h2>
        {messages.length === 0 && <p className="text-sm text-slate-500">Abhi koi message nahi.</p>}
        {messages.map((m: any) => (
          <div key={m._id.toString()} className="bg-white p-4 border border-slate-200 rounded-lg text-sm">
            <p className="font-semibold text-slate-900">{m.name} · <a href={`mailto:${m.email}`} className="text-blue-700">{m.email}</a></p>
            <p className="text-slate-600 whitespace-pre-wrap">{m.subject ? `${m.subject}: ` : ""}{m.message}</p>
          </div>
        ))}
      </div>

      {/* Add Project Form */}
      <form action={createProject} className="space-y-4 bg-white p-6 rounded-xl border border-slate-200">
        <h2 className="text-xl font-semibold text-slate-900">Add New Project</h2>
        <input name="title" placeholder="Project Title" required className="w-full p-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded" />
        <textarea name="description" placeholder="Description" required className="w-full p-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded" />
        <input name="tags" placeholder="Tags (comma separated e.g. React, Node, Tailwind)" className="w-full p-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded" />
        <input name="liveUrl" placeholder="Live Demo URL" className="w-full p-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded" />
        <input name="githubUrl" placeholder="GitHub Repository URL" className="w-full p-2.5 bg-slate-50 border border-slate-200 text-slate-900 rounded" />
        <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded font-medium hover:bg-blue-500">
          Add Project
        </button>
      </form>

      {/* Delete / Manage Projects List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900">Existing Projects</h2>
        {projects.map((p: any) => (
          <div key={p._id.toString()} className="flex justify-between items-center bg-white p-4 border border-slate-200 rounded">
            <div>
              <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
              <p className="text-xs text-slate-600">{p.description}</p>
            </div>
            <form action={deleteProject.bind(null, p._id.toString())}>
              <button type="submit" className="px-3 py-1 bg-red-600/20 text-red-700 border border-red-200 rounded text-sm hover:bg-red-600 hover:text-white transition-colors">
                Delete
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}