"use client";

import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { ArrowLeft, LogOut, Plus, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import type { projectProps } from "@/types/project";
import type { ContentSection } from "@/lib/site-content";
import ContentFields from "@/components/admin/ContentFields";

type ProjectDraft = Omit<projectProps, "isListView" | "onSelect">;

const blankProject: ProjectDraft = {
  id: 0,
  title: "",
  deployURL: "",
  gitURL: "",
  content: "",
  category: "Full Stack",
  thumbnail: "/",
  year: new Date().getFullYear().toString(),
  technologies: [],
};

const inputClass =
  "glass-input w-full rounded-xl px-4 py-3 text-sm outline-none transition placeholder:text-[var(--text-muted)]";

const contentLabels: Record<ContentSection, string> = {
  hero: "Hero section", about: "About me", services: "Services", education: "Education",
  skills: "Skills & technology", contact: "Contact information", footer: "Footer",
  privacy: "Privacy policy", terms: "Terms", theme: "Default website theme",
};

async function readError(response: Response) {
  const body = await response.json().catch(() => ({}));
  return typeof body.error === "string" ? body.error : "Something went wrong.";
}

export default function AdminProjects() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [projects, setProjects] = useState<ProjectDraft[]>([]);
  const [draft, setDraft] = useState<ProjectDraft>(blankProject);
  const [isNew, setIsNew] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [activeTab, setActiveTab] = useState<"projects" | "content">("projects");
  const [activeSection, setActiveSection] = useState<ContentSection>("hero");
  const [contentDocuments, setContentDocuments] = useState<Partial<Record<ContentSection, Record<string, unknown>>>>({});
  const [contentDraft, setContentDraft] = useState<Record<string, unknown>>({});
  const [contentSchemas, setContentSchemas] = useState<Partial<Record<ContentSection, Record<string, unknown>>>>({});

  useEffect(() => {
    let active = true;
    fetch("/api/admin/projects", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return;
        const data = await response.json();
        if (active) {
          setProjects(data.projects);
          setAuthenticated(true);
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const loadProjects = async () => {
    const response = await fetch("/api/admin/projects", { cache: "no-store" });
    if (!response.ok) throw new Error(await readError(response));
    const data = await response.json();
    setProjects(data.projects);
  };

  const loadContent = async () => {
    const response = await fetch("/api/admin/content", { cache: "no-store" });
    if (!response.ok) throw new Error(await readError(response));
    const data = await response.json();
    setContentDocuments(data.content);
    setContentSchemas(data.schema);
    setContentDraft(data.content[activeSection]);
  };

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) throw new Error(await readError(response));
      await loadProjects();
      await loadContent();
      setAuthenticated(true);
      setPassword("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  };

  const editProject = (project: ProjectDraft) => {
    setDraft({ ...project, technologies: [...project.technologies] });
    setIsNew(false);
    setError("");
    setNotice("");
  };

  const selectContentSection = (section: ContentSection) => {
    setActiveSection(section);
    setContentDraft(contentDocuments[section] ?? {});
    setError("");
    setNotice("");
  };

  const saveContent = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: activeSection, content: contentDraft }),
      });
      if (!response.ok) throw new Error(await readError(response));
      setContentDocuments({ ...contentDocuments, [activeSection]: contentDraft });
      setNotice(`${contentLabels[activeSection]} saved. Reload the public site to see the changes.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save this section.");
    } finally {
      setBusy(false);
    }
  };

  const addProject = () => {
    const nextId = Math.max(0, ...projects.map((project) => project.id)) + 1;
    setDraft({ ...blankProject, id: nextId });
    setIsNew(true);
    setError("");
    setNotice("");
  };

  const saveProject = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...draft,
          technologies: draft.technologies
            .map((technology) => technology.trim())
            .filter(Boolean),
        }),
      });
      if (!response.ok) throw new Error(await readError(response));
      await loadProjects();
      setNotice("Project saved. The public portfolio now shows this version.");
      setIsNew(false);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save project.");
    } finally {
      setBusy(false);
    }
  };

  const deleteProject = async (id: number) => {
    if (!window.confirm("Delete this project from the portfolio?")) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(`/api/admin/projects?id=${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error(await readError(response));
      await loadProjects();
      if (draft.id === id) {
        setDraft(blankProject);
        setIsNew(false);
      }
      setNotice("Project deleted.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete project.");
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setProjects([]);
    setDraft(blankProject);
    setNotice("");
  };

  return (
    <main className="min-h-screen px-4 py-10 text-[var(--text-heading)] sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] transition hover:text-[var(--accent)]">
          <ArrowLeft className="h-4 w-4" /> View portfolio
        </Link>

        {!authenticated ? (
          <section className="glass-panel mx-auto mt-20 max-w-md rounded-3xl p-8 shadow-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Admin access</p>
            <h1 className="mt-3 text-3xl font-bold text-[var(--text-heading)]">Portfolio manager</h1>
            <p className="mt-3 text-sm leading-6 text-[var(--text-body)]">Sign in to manage projects, portfolio sections, theme defaults, and legal pages.</p>
            <form onSubmit={signIn} className="mt-7 space-y-4">
              <label className="block text-sm text-[var(--text-body)]" htmlFor="admin-password">Admin password</label>
              <input id="admin-password" autoComplete="current-password" type="password" required value={password} onChange={(event) => setPassword(event.target.value)} className={inputClass} />
              {error && <p role="alert" className="text-sm text-rose-700 dark:text-rose-300">{error}</p>}
              <button disabled={busy} className="btn-gradient w-full rounded-xl px-4 py-3 text-sm font-semibold disabled:opacity-50">{busy ? "Signing in…" : "Sign in"}</button>
            </form>
          </section>
        ) : (
          <>
            <header className="mt-10 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Admin</p>
                <h1 className="mt-2 text-3xl font-bold text-[var(--text-heading)] sm:text-4xl">Portfolio manager</h1>
                <p className="mt-2 text-sm text-[var(--text-muted)]">Project edits and website content are saved to MongoDB.</p>
              </div>
              <button onClick={signOut} className="btn-glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm"><LogOut className="h-4 w-4" /> Sign out</button>
            </header>

            <div className="mt-7 flex gap-2 border-b border-[var(--border-glass)] pb-3">
              <button onClick={() => setActiveTab("projects")} className={`${activeTab === "projects" ? "btn-gradient" : "btn-glass"} rounded-xl px-4 py-2 text-sm font-semibold`}>Projects</button>
              <button onClick={() => { setActiveTab("content"); if (Object.keys(contentDocuments).length === 0) loadContent().catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load content.")); }} className={`${activeTab === "content" ? "btn-gradient" : "btn-glass"} rounded-xl px-4 py-2 text-sm font-semibold`}>Website content</button>
            </div>

            {error && <p role="alert" className="mt-6 rounded-xl border border-rose-500/25 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-200">{error}</p>}
            {notice && <p role="status" className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-200">{notice}</p>}

            {activeTab === "projects" ? (
            <div className="mt-8 grid gap-7 lg:grid-cols-[0.85fr_1.4fr]">
              <section className="glass-panel h-fit rounded-2xl p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h2 className="font-semibold">Projects ({projects.length})</h2>
                  <button onClick={addProject} className="btn-gradient inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"><Plus className="h-4 w-4" /> Add project</button>
                </div>
                <div className="space-y-2">
                  {projects.map((project) => (
                    <div key={project.id} className={`flex items-center gap-2 rounded-xl border p-3 ${draft.id === project.id && !isNew ? "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.12)]" : "border-[var(--border-glass)] bg-[var(--surface-glass)]"}`}>
                      <button onClick={() => editProject(project)} className="min-w-0 flex-1 text-left">
                        <span className="block truncate text-sm font-medium text-[var(--text-heading)]">{project.title}</span>
                        <span className="mt-1 block text-xs text-[var(--text-muted)]">{project.category} · {project.year}</span>
                      </button>
                      <button aria-label={`Delete ${project.title}`} onClick={() => deleteProject(project.id)} disabled={busy} className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-rose-400/10 hover:text-rose-500"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  ))}
                  {projects.length === 0 && <p className="py-5 text-sm text-[var(--text-muted)]">No projects yet. Add one to get started.</p>}
                </div>
              </section>

              <form onSubmit={saveProject} className="glass-panel space-y-5 rounded-2xl p-5 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold">{isNew ? "New project" : `Edit project #${draft.id || "—"}`}</h2>
                  <button disabled={busy} className="btn-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-50"><Save className="h-4 w-4" /> Save</button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-xs text-[var(--text-muted)]">Project title<input required value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} className={inputClass} /></label>
                  <label className="space-y-2 text-xs text-[var(--text-muted)]">Category<input required value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} className={inputClass} /></label>
                  <label className="space-y-2 text-xs text-[var(--text-muted)]">Date or year<input required value={draft.year} onChange={(event) => setDraft({ ...draft, year: event.target.value })} className={inputClass} /></label>
                  <label className="space-y-2 text-xs text-[var(--text-muted)]">Thumbnail path or URL<input required value={draft.thumbnail} onChange={(event) => setDraft({ ...draft, thumbnail: event.target.value })} className={inputClass} /></label>
                  <label className="space-y-2 text-xs text-[var(--text-muted)]">Live project URL<input type="url" value={draft.deployURL} onChange={(event) => setDraft({ ...draft, deployURL: event.target.value })} className={inputClass} /></label>
                  <label className="space-y-2 text-xs text-[var(--text-muted)]">Source code URL<input type="url" value={draft.gitURL} onChange={(event) => setDraft({ ...draft, gitURL: event.target.value })} className={inputClass} /></label>
                </div>
                <label className="block space-y-2 text-xs text-[var(--text-muted)]">Description<textarea required rows={5} value={draft.content} onChange={(event) => setDraft({ ...draft, content: event.target.value })} className={inputClass} /></label>
                <label className="block space-y-2 text-xs text-[var(--text-muted)]">Technologies <span className="text-[var(--text-muted)]">(comma separated)</span><input value={draft.technologies.join(", ")} onChange={(event) => setDraft({ ...draft, technologies: event.target.value.split(",") })} className={inputClass} /></label>
              </form>
            </div>
            ) : (
              <div className="mt-8 grid gap-7 lg:grid-cols-[0.7fr_1.5fr]">
                <section className="glass-panel h-fit rounded-2xl p-5">
                  <h2 className="mb-4 font-semibold">Edit a section</h2>
                  <div className="space-y-2">
                    {(Object.keys(contentLabels) as ContentSection[]).map((section) => (
                      <button key={section} onClick={() => selectContentSection(section)} className={`block w-full rounded-xl px-3 py-2.5 text-left text-sm ${activeSection === section ? "bg-[rgba(var(--accent-rgb),0.16)] font-semibold text-[var(--accent)]" : "text-[var(--text-body)] hover:bg-[var(--surface-glass)] hover:text-[var(--text-heading)]"}`}>{contentLabels[section]}</button>
                    ))}
                  </div>
                </section>
                <form onSubmit={saveContent} className="glass-panel space-y-4 rounded-2xl p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div><h2 className="text-lg font-semibold text-[var(--text-heading)]">{contentLabels[activeSection]}</h2><p className="mt-1 text-xs text-[var(--text-muted)]">Edit the fields below, then save.</p></div>
                    <button disabled={busy} className="btn-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-50"><Save className="h-4 w-4" /> Save section</button>
                  </div>
                  <p className="text-sm leading-6 text-[var(--text-muted)]">Update the text, links, and list items here. Use the add and remove controls to manage repeated entries.</p>
                  {contentSchemas[activeSection] && <ContentFields value={contentDraft} schema={contentSchemas[activeSection]!} onChange={setContentDraft} />}
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
