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
    <main className="min-h-screen px-3 py-6 text-[var(--text-heading)] sm:px-8 sm:py-10">
      <div className="mx-auto w-full max-w-6xl">


        {!authenticated ? (
          <section className="glass-panel mx-auto mt-12 max-w-md rounded-3xl p-5 shadow-2xl sm:mt-20 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Admin access</p>
            <h1 className="mt-3 text-3xl font-bold text-[var(--text-heading)]">Portfolio manager</h1>
            <p className="mt-3 text-sm leading-6 text-[var(--text-body)]">Sign in to manage projects, portfolio sections, theme defaults, and legal pages.</p>
            <form onSubmit={signIn} className="mt-7 space-y-4">
              <label className="block text-sm text-[var(--text-body)]" htmlFor="admin-password">Admin password</label>
              <input id="admin-password" autoComplete="current-password" type="password" required value={password} onChange={(event) => setPassword(event.target.value)} className={inputClass} />
              {error && <p role="alert" className="text-sm text-rose-700 dark:text-rose-300">{error}</p>}
              <button disabled={busy} className="btn-gradient w-full rounded-xl px-4 py-3 text-sm font-semibold disabled:opacity-50">{busy ? "Signing in…" : "Sign in"}</button>
              <button disabled={busy} onClick={() => window.location.href = "/"} className="btn-gradient w-full rounded-xl px-4 py-3 text-sm font-semibold disabled:opacity-50">{busy ? "Going back…" : "Back to portfolio"}</button>
            </form>
          </section>
        ) : (
          <>
            <header className="mt-8 flex flex-col items-stretch justify-between gap-4 sm:mt-10 sm:flex-row sm:items-end sm:gap-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">Admin</p>
                <h1 className="mt-2 text-3xl font-bold text-[var(--text-heading)] sm:text-4xl">Portfolio manager</h1>
                <p className="mt-2 text-sm text-[var(--text-muted)]">Project edits and website content are saved to MongoDB.</p>
              </div>
              <button onClick={signOut} className="btn-glass inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm sm:w-auto"><LogOut className="h-4 w-4" /> Sign out</button>
            </header>

            <div className="mt-6 grid grid-cols-2 gap-2 border-b border-[var(--border-glass)] pb-3 sm:mt-7 sm:flex">
              <button onClick={() => setActiveTab("projects")} className={`${activeTab === "projects" ? "btn-gradient" : "btn-glass"} min-w-0 rounded-xl px-3 py-2.5 text-center text-xs font-semibold sm:px-4 sm:text-sm`}>Projects</button>
              <button onClick={() => { setActiveTab("content"); if (Object.keys(contentDocuments).length === 0) loadContent().catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load content.")); }} className={`${activeTab === "content" ? "btn-gradient" : "btn-glass"} min-w-0 rounded-xl px-3 py-2.5 text-center text-xs font-semibold sm:px-4 sm:text-sm`}>Website content</button>
            </div>

            {error && <p role="alert" className="mt-5 break-words rounded-xl border border-rose-500/25 bg-rose-500/10 p-3 text-sm text-rose-700 dark:text-rose-200 sm:mt-6 sm:p-4">{error}</p>}
            {notice && <p role="status" className="mt-5 break-words rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-200 sm:mt-6 sm:p-4">{notice}</p>}

            {activeTab === "projects" ? (
            <div className="mt-5 grid min-w-0 gap-4 sm:mt-8 sm:gap-7 lg:grid-cols-[0.85fr_1.4fr]">
              <section className="glass-panel h-fit min-w-0 rounded-2xl p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h2 className="font-semibold">Projects ({projects.length})</h2>
                  <button onClick={addProject} className="btn-gradient inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold"><Plus className="h-4 w-4" /> Add project</button>
                </div>
                <div className="max-h-56 space-y-2 overflow-y-auto overscroll-contain pr-1 lg:max-h-none lg:overflow-visible">
                  {projects.map((project) => (
                    <div key={project.id} className={`flex min-h-14 items-center gap-2 rounded-xl border p-2.5 sm:p-3 ${draft.id === project.id && !isNew ? "border-[var(--accent)] bg-[rgba(var(--accent-rgb),0.12)]" : "border-[var(--border-glass)] bg-[var(--surface-glass)]"}`}>
                      <button onClick={() => editProject(project)} className="min-h-10 min-w-0 flex-1 text-left">
                        <span className="block truncate text-sm font-medium text-[var(--text-heading)]">{project.title}</span>
                        <span className="mt-1 block text-xs text-[var(--text-muted)]">{project.category} · {project.year}</span>
                      </button>
                      <button aria-label={`Delete ${project.title}`} onClick={() => deleteProject(project.id)} disabled={busy} className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-rose-400/10 hover:text-rose-500"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  ))}
                  {projects.length === 0 && <p className="py-5 text-sm text-[var(--text-muted)]">No projects yet. Add one to get started.</p>}
                </div>
              </section>

              <form onSubmit={saveProject} className="glass-panel min-w-0 space-y-5 rounded-2xl p-4 sm:p-7">
                <div className="sticky top-2 z-20 -mx-1 flex items-center justify-between gap-2 rounded-xl bg-[var(--bg-primary)]/85 p-2 backdrop-blur-xl sm:static sm:mx-0 sm:gap-3 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
                  <h2 className="text-lg font-semibold">{isNew ? "New project" : `Edit project #${draft.id || "—"}`}</h2>
                  <button disabled={busy} className="btn-gradient inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold disabled:opacity-50 sm:px-4 sm:text-sm"><Save className="h-4 w-4" /> Save</button>
                </div>
                <div className="grid min-w-0 gap-4 sm:grid-cols-2">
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
              <div className="mt-5 grid min-w-0 gap-4 sm:mt-8 sm:gap-7 lg:grid-cols-[0.7fr_1.5fr]">
                <label className="block space-y-2 text-xs font-semibold text-[var(--text-muted)] lg:hidden">
                  Choose a section
                  <select value={activeSection} onChange={(event) => selectContentSection(event.target.value as ContentSection)} className={inputClass}>
                    {(Object.keys(contentLabels) as ContentSection[]).map((section) => <option key={section} value={section}>{contentLabels[section]}</option>)}
                  </select>
                </label>
                <section className="glass-panel hidden h-fit rounded-2xl p-5 lg:block">
                  <h2 className="mb-4 font-semibold">Edit a section</h2>
                  <div className="space-y-2">
                    {(Object.keys(contentLabels) as ContentSection[]).map((section) => (
                      <button key={section} onClick={() => selectContentSection(section)} className={`block w-full rounded-xl px-3 py-2.5 text-left text-sm ${activeSection === section ? "bg-[rgba(var(--accent-rgb),0.16)] font-semibold text-[var(--accent)]" : "text-[var(--text-body)] hover:bg-[var(--surface-glass)] hover:text-[var(--text-heading)]"}`}>{contentLabels[section]}</button>
                    ))}
                  </div>
                </section>
                <form onSubmit={saveContent} className="glass-panel min-w-0 space-y-4 rounded-2xl p-4 sm:p-7">
                  <div className="sticky top-2 z-20 -mx-1 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--bg-primary)]/85 p-2 backdrop-blur-xl sm:static sm:mx-0 sm:gap-3 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
                    <div><h2 className="text-lg font-semibold text-[var(--text-heading)]">{contentLabels[activeSection]}</h2><p className="mt-1 text-xs text-[var(--text-muted)]">Edit the fields below, then save.</p></div>
                    <button disabled={busy} className="btn-gradient inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold disabled:opacity-50 sm:px-4 sm:text-sm"><Save className="h-4 w-4" /> Save section</button>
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
