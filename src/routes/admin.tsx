import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useCallback } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Plus, Pencil, Trash2, CheckCircle2, X, Save, LogOut, LayoutDashboard, FileText, FolderOpen, MessageCircle, Mail, Eye, EyeOff, Loader2, RefreshCw } from "lucide-react";
import {
  adminLogin,
  adminGetPosts, adminCreatePost, adminUpdatePost, adminDeletePost,
  adminGetProjects, adminCreateProject, adminUpdateProject, adminDeleteProject,
  adminGetComments, adminApproveComment, adminDeleteComment,
  adminGetContacts, adminUpdateContactStatus,
} from "@/lib/admin.server";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — PanelRadient" }] }),
  component: AdminPage,
});

type Tab = "dashboard" | "projects" | "blog" | "comments" | "contacts";

function AdminPage() {
  const loginFn = useServerFn(adminLogin);
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("pr_admin_pw");
    if (saved) { setPw(saved); setAuthed(true); }
  }, []);

  async function login(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await loginFn({ data: { password: pw } });
      if (res.ok) { sessionStorage.setItem("pr_admin_pw", pw); setAuthed(true); }
      else { setPwError(true); setTimeout(() => setPwError(false), 2000); }
    } catch { setPwError(true); setTimeout(() => setPwError(false), 2000); }
    finally { setLoading(false); }
  }

  function logout() { sessionStorage.removeItem("pr_admin_pw"); setAuthed(false); setPw(""); }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 pt-20 pb-20">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-accent/80 flex items-center justify-center">
              <LayoutDashboard className="h-7 w-7 text-white" />
            </div>
            <h1 className="font-display text-3xl heading-gradient">Admin Panel</h1>
            <p className="mt-2 text-sm text-foreground/50">PanelRadient management console</p>
          </div>
          <form onSubmit={login} className="rounded-2xl border border-border bg-surface/40 p-8 space-y-5 backdrop-blur-xl">
            <div>
              <label className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">Password</label>
              <div className="relative">
                <input type={showPw ? "text" : "password"} value={pw} onChange={e => setPw(e.target.value)}
                  className={`w-full rounded-lg border bg-surface/60 px-3 py-3 pr-10 text-sm outline-none transition-colors focus:border-accent ${pwError ? "border-red-500" : "border-border"}`}
                  placeholder="Enter admin password" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground">
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {pwError && <p className="mt-1.5 text-xs text-red-400">Incorrect password.</p>}
            </div>
            <button type="submit" disabled={loading} className="w-full rounded-full bg-gradient-to-r from-primary to-accent py-3 text-sm font-medium text-white transition-all hover:shadow-[0_10px_30px_-10px_rgba(199,167,108,0.5)] disabled:opacity-50">
              {loading ? <Loader2 className="h-4 w-4 animate-spin mx-auto" /> : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <AdminDashboard password={pw} onLogout={logout} />;
}

function AdminDashboard({ password, onLogout }: { password: string; onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [posts, setPosts] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [comments, setComments] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  const getPostsFn = useServerFn(adminGetPosts);
  const getProjectsFn = useServerFn(adminGetProjects);
  const getCommentsFn = useServerFn(adminGetComments);
  const getContactsFn = useServerFn(adminGetContacts);

  const loadAll = useCallback(async () => {
    setDataLoading(true);
    try {
      const [p, pr, c, co] = await Promise.all([
        getPostsFn({ data: { password } }),
        getProjectsFn({ data: { password } }),
        getCommentsFn({ data: { password } }),
        getContactsFn({ data: { password } }),
      ]);
      setPosts(p as any[]);
      setProjects(pr as any[]);
      setComments(c as any[]);
      setContacts(co as any[]);
    } catch (err) { console.error(err); }
    finally { setDataLoading(false); }
  }, [password]);

  useEffect(() => { loadAll(); }, [loadAll]);

  const tabs: { id: Tab; label: string; Icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
    { id: "projects", label: "Projects", Icon: FolderOpen },
    { id: "blog", label: "Blog", Icon: FileText },
    { id: "comments", label: "Comments", Icon: MessageCircle, badge: comments.filter(c => !c.approved).length || undefined },
    { id: "contacts", label: "Quotes", Icon: Mail, badge: contacts.filter(c => c.status === "new").length || undefined },
  ];

  return (
    <div className="flex min-h-screen flex-col pt-20">
      <div className="fixed inset-x-0 top-16 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3 lg:px-10">
          <div className="flex items-center gap-1 overflow-x-auto">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`relative flex items-center gap-2 rounded-lg px-4 py-2 text-xs uppercase tracking-[0.18em] whitespace-nowrap transition-all ${tab === t.id ? "bg-accent/10 text-accent" : "text-foreground/50 hover:text-foreground"}`}>
                <t.Icon className="h-3.5 w-3.5" />{t.label}
                {t.badge ? <span className="ml-1 rounded-full bg-accent text-background text-[9px] px-1.5 py-0.5 font-bold">{t.badge}</span> : null}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <button onClick={loadAll} className="p-1.5 text-foreground/40 hover:text-foreground transition-colors" title="Refresh">
              <RefreshCw className={`h-3.5 w-3.5 ${dataLoading ? "animate-spin" : ""}`} />
            </button>
            <button onClick={onLogout} className="flex items-center gap-1.5 text-xs text-foreground/40 hover:text-foreground transition-colors">
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 py-8 lg:px-10 mt-12">
        <div className="mx-auto max-w-[1400px]">
          {dataLoading && tab === "dashboard" ? (
            <div className="flex items-center justify-center py-20 text-foreground/40"><Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading…</div>
          ) : (
            <>
              {tab === "dashboard" && <DashboardView posts={posts} projects={projects} comments={comments} contacts={contacts} />}
              {tab === "projects" && <ProjectsManager password={password} projects={projects} onRefresh={loadAll} />}
              {tab === "blog" && <BlogManager password={password} posts={posts} onRefresh={loadAll} />}
              {tab === "comments" && <CommentsManager password={password} comments={comments} posts={posts} onRefresh={loadAll} />}
              {tab === "contacts" && <ContactsManager password={password} contacts={contacts} onRefresh={loadAll} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function DashboardView({ posts, projects, comments, contacts }: any) {
  return (
    <div>
      <h2 className="font-display text-3xl heading-gradient mb-8">Dashboard</h2>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-10">
        {[
          { label: "Projects", value: projects.length, color: "text-primary" },
          { label: "Blog Posts", value: posts.length, color: "text-accent" },
          { label: "Pending Comments", value: comments.filter((c: any) => !c.approved).length, color: "text-yellow-400" },
          { label: "New Quote Requests", value: contacts.filter((c: any) => c.status === "new").length, color: "text-green-400" },
        ].map(s => (
          <div key={s.label} className="rounded-2xl border border-border bg-surface/40 p-6">
            <div className={`font-display text-4xl ${s.color}`}>{s.value}</div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-foreground/50">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-border bg-surface/30 p-6">
        <h3 className="font-display text-lg mb-4">Business Notes</h3>
        <ul className="space-y-2 text-sm text-foreground/70">
          {[
            "Pricing for Romania market — pending confirmation. Update configurator once set.",
            "100 m² installation takes ~10 days. Include in all proposals.",
            "Plastering & painting: fixed price per m² — awaiting final figure.",
            "Solar panel partnership: contact certified installers in Romania & UK.",
            "UK air conditioning ban article published — use in marketing.",
            "Remote monitoring device: optional add-on. Present to clients as extra.",
            "To give an accurate price, always request house plans from the client.",
          ].map((note, i) => (
            <li key={i} className="flex items-start gap-2"><span className="text-accent mt-0.5 flex-shrink-0">•</span>{note}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ── Projects Manager ──────────────────────────────────────────────────────────
function ProjectsManager({ password, projects, onRefresh }: { password: string; projects: any[]; onRefresh: () => void }) {
  const createFn = useServerFn(adminCreateProject);
  const updateFn = useServerFn(adminUpdateProject);
  const deleteFn = useServerFn(adminDeleteProject);
  const blank = { title: "", location: "", area: "", panels: 0, savings: "", description: "" };
  const [editing, setEditing] = useState<any>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(blank);
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    try {
      if (editing) await updateFn({ data: { password, id: editing.id, project: form } });
      else await createFn({ data: { password, project: form } });
      setAdding(false); setEditing(null); onRefresh();
    } finally { setBusy(false); }
  }

  async function del(id: string) {
    if (!confirm("Delete this project?")) return;
    await deleteFn({ data: { password, id } });
    onRefresh();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-3xl heading-gradient">Projects</h2>
        <button onClick={() => { setForm(blank); setAdding(true); setEditing(null); }}
          className="inline-flex items-center gap-2 rounded-full bg-accent/10 border border-accent/40 text-accent px-4 py-2 text-xs uppercase tracking-[0.18em] hover:bg-accent hover:text-background transition-all">
          <Plus className="h-3.5 w-3.5" /> Add Project
        </button>
      </div>
      {(adding || editing) && (
        <FormCard title={adding ? "New Project" : "Edit Project"} onSave={save} onCancel={() => { setAdding(false); setEditing(null); }} busy={busy}>
          <Field label="Title" value={form.title} onChange={v => setForm(p => ({ ...p, title: v }))} />
          <Field label="Location" value={form.location} onChange={v => setForm(p => ({ ...p, location: v }))} />
          <Field label="Area (e.g. 290 m²)" value={form.area} onChange={v => setForm(p => ({ ...p, area: v }))} />
          <Field label="Panels" type="number" value={String(form.panels)} onChange={v => setForm(p => ({ ...p, panels: Number(v) }))} />
          <Field label="Savings (e.g. 37%)" value={form.savings} onChange={v => setForm(p => ({ ...p, savings: v }))} />
          <Field label="Description" textarea value={form.description} onChange={v => setForm(p => ({ ...p, description: v }))} />
        </FormCard>
      )}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(p => (
          <div key={p.id} className="rounded-2xl border border-border bg-surface/40 p-5">
            <div className="flex items-start justify-between mb-2">
              <div className="font-display text-lg">{p.title}</div>
              <div className="flex gap-1.5">
                <button onClick={() => { setForm(p); setEditing(p); setAdding(false); }} className="rounded-lg p-1.5 text-foreground/40 hover:bg-surface hover:text-accent transition-all"><Pencil className="h-3.5 w-3.5" /></button>
                <button onClick={() => del(p.id)} className="rounded-lg p-1.5 text-foreground/40 hover:bg-surface hover:text-red-400 transition-all"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
            <div className="text-xs text-foreground/50 mb-3">{p.location} · {p.area} · {p.panels} panels · {p.savings} savings</div>
            <p className="text-xs text-foreground/60 line-clamp-2">{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Blog Manager ──────────────────────────────────────────────────────────────
function BlogManager({ password, posts, onRefresh }: { password: string; posts: any[]; onRefresh: () => void }) {
  const createFn = useServerFn(adminCreatePost);
  const updateFn = useServerFn(adminUpdatePost);
  const deleteFn = useServerFn(adminDeletePost);
  const blank = { slug: "", title: "", excerpt: "", body: "", author: "", category: "", publishedAt: new Date().toISOString().split("T")[0], featured: false };
  const [editing, setEditing] = useState<any>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState<any>(blank);
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    try {
      if (editing) await updateFn({ data: { password, id: editing.id, post: form } });
      else await createFn({ data: { password, post: form } });
      setAdding(false); setEditing(null); onRefresh();
    } finally { setBusy(false); }
  }

  async function del(id: string) {
    if (!confirm("Delete this post?")) return;
    await deleteFn({ data: { password, id } });
    onRefresh();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-3xl heading-gradient">Blog Posts</h2>
        <button onClick={() => { setForm(blank); setAdding(true); setEditing(null); }}
          className="inline-flex items-center gap-2 rounded-full bg-accent/10 border border-accent/40 text-accent px-4 py-2 text-xs uppercase tracking-[0.18em] hover:bg-accent hover:text-background transition-all">
          <Plus className="h-3.5 w-3.5" /> New Post
        </button>
      </div>
      {(adding || editing) && (
        <FormCard title={adding ? "New Post" : "Edit Post"} onSave={save} onCancel={() => { setAdding(false); setEditing(null); }} busy={busy} wide>
          <Field label="Title" value={form.title} onChange={v => setForm((p: any) => ({ ...p, title: v }))} />
          <Field label="Category" value={form.category} onChange={v => setForm((p: any) => ({ ...p, category: v }))} />
          <Field label="Author" value={form.author} onChange={v => setForm((p: any) => ({ ...p, author: v }))} />
          <Field label="Published Date" type="date" value={form.publishedAt} onChange={v => setForm((p: any) => ({ ...p, publishedAt: v }))} />
          <Field label="Excerpt" textarea value={form.excerpt} onChange={v => setForm((p: any) => ({ ...p, excerpt: v }))} />
          <Field label="Body (Markdown)" textarea rows={12} value={form.body} onChange={v => setForm((p: any) => ({ ...p, body: v }))} />
          <label className="flex items-center gap-2 text-sm text-foreground/70 cursor-pointer">
            <input type="checkbox" checked={form.featured} onChange={e => setForm((p: any) => ({ ...p, featured: e.target.checked }))} className="accent-accent" />
            Featured post
          </label>
        </FormCard>
      )}
      <div className="space-y-3">
        {posts.map(p => (
          <div key={p.id} className="flex items-center gap-4 rounded-xl border border-border bg-surface/40 p-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <div className="font-medium text-sm truncate">{p.title}</div>
                {p.featured && <span className="text-[9px] uppercase tracking-[0.2em] rounded-full bg-accent/20 text-accent px-2 py-0.5 flex-shrink-0">Featured</span>}
              </div>
              <div className="text-[11px] text-foreground/40">{p.category} · {p.author} · {p.publishedAt}</div>
            </div>
            <div className="flex gap-1.5 flex-shrink-0">
              <button onClick={() => { setForm(p); setEditing(p); setAdding(false); }} className="rounded-lg p-1.5 text-foreground/40 hover:bg-surface hover:text-accent transition-all"><Pencil className="h-3.5 w-3.5" /></button>
              <button onClick={() => del(p.id)} className="rounded-lg p-1.5 text-foreground/40 hover:bg-surface hover:text-red-400 transition-all"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Comments Manager ──────────────────────────────────────────────────────────
function CommentsManager({ password, comments, posts, onRefresh }: { password: string; comments: any[]; posts: any[]; onRefresh: () => void }) {
  const approveFn = useServerFn(adminApproveComment);
  const deleteFn = useServerFn(adminDeleteComment);
  const postTitle = (id: string) => posts.find(p => p.id === id)?.title ?? "Unknown Post";

  async function approve(id: string) { await approveFn({ data: { password, id } }); onRefresh(); }
  async function del(id: string) { if (!confirm("Delete?")) return; await deleteFn({ data: { password, id } }); onRefresh(); }

  const pending = comments.filter(c => !c.approved);
  const approved = comments.filter(c => c.approved);

  return (
    <div>
      <h2 className="font-display text-3xl heading-gradient mb-6">Comments</h2>
      {pending.length > 0 && (
        <div className="mb-8">
          <div className="text-[10px] uppercase tracking-[0.3em] text-yellow-400 mb-3">Pending ({pending.length})</div>
          <div className="space-y-3">
            {pending.map(c => (
              <div key={c.id} className="rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-medium text-sm">{c.name}</span>
                      <span className="text-[10px] text-foreground/40">{c.email}</span>
                      <span className="text-[10px] text-foreground/30 ml-auto">{new Date(c.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="text-[10px] text-accent/70 mb-2 truncate">On: {postTitle(c.postId)}</div>
                    <p className="text-sm text-foreground/70">{c.text}</p>
                  </div>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <button onClick={() => approve(c.id)} className="rounded-lg p-1.5 text-foreground/40 hover:bg-surface hover:text-green-400 transition-all" title="Approve"><CheckCircle2 className="h-3.5 w-3.5" /></button>
                    <button onClick={() => del(c.id)} className="rounded-lg p-1.5 text-foreground/40 hover:bg-surface hover:text-red-400 transition-all" title="Delete"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div>
        <div className="text-[10px] uppercase tracking-[0.3em] text-accent/70 mb-3">Approved ({approved.length})</div>
        {approved.length === 0 ? <p className="text-sm text-foreground/40">No approved comments yet.</p> : (
          <div className="space-y-3">
            {approved.map(c => (
              <div key={c.id} className="rounded-xl border border-border bg-surface/40 p-4 flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-medium text-sm">{c.name}</span>
                    <span className="text-[10px] text-foreground/40">{c.email}</span>
                    <span className="text-[10px] text-foreground/30 ml-auto">{new Date(c.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="text-[10px] text-accent/70 mb-2 truncate">On: {postTitle(c.postId)}</div>
                  <p className="text-sm text-foreground/70">{c.text}</p>
                </div>
                <button onClick={() => del(c.id)} className="rounded-lg p-1.5 text-foreground/40 hover:bg-surface hover:text-red-400 transition-all flex-shrink-0"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Contacts Manager ──────────────────────────────────────────────────────────
function ContactsManager({ password, contacts, onRefresh }: { password: string; contacts: any[]; onRefresh: () => void }) {
  const updateStatusFn = useServerFn(adminUpdateContactStatus);

  async function setStatus(id: string, status: string) {
    await updateStatusFn({ data: { password, id, status } });
    onRefresh();
  }

  const statusColor: Record<string, string> = {
    new: "bg-green-500/20 text-green-400 border-green-500/30",
    "in-progress": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    quoted: "bg-accent/20 text-accent border-accent/30",
    closed: "bg-foreground/10 text-foreground/40 border-border",
  };

  return (
    <div>
      <h2 className="font-display text-3xl heading-gradient mb-6">Quote Requests</h2>
      {contacts.length === 0 ? <p className="text-sm text-foreground/40">No quote requests yet.</p> : (
        <div className="space-y-4">
          {contacts.map(c => (
            <div key={c.id} className="rounded-2xl border border-border bg-surface/40 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="font-display text-lg">{c.name}</div>
                  <div className="text-sm text-foreground/50">{c.email}{c.phone ? ` · ${c.phone}` : ""}{c.company ? ` · ${c.company}` : ""}</div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] text-foreground/30">{new Date(c.createdAt).toLocaleString()}</span>
                  <span className={`text-[10px] uppercase tracking-[0.2em] rounded-full border px-3 py-1 ${statusColor[c.status] ?? statusColor.new}`}>{c.status}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm mb-4 md:grid-cols-4">
                {[
                  { l: "Project", v: c.projectType },
                  { l: "Area", v: c.area || "—" },
                  { l: "Rooms", v: c.rooms || "—" },
                  { l: "Location", v: c.location || "—" },
                  { l: "System", v: c.mode || "—" },
                  { l: "Timeline", v: c.timeline || "—" },
                  { l: "Budget", v: c.budget || "—" },
                  { l: "Source", v: c.source || "—" },
                ].map(row => (
                  <div key={row.l}>
                    <div className="text-[9px] uppercase tracking-[0.25em] text-foreground/35">{row.l}</div>
                    <div className="text-sm mt-0.5">{row.v}</div>
                  </div>
                ))}
              </div>
              {(c.hasDrawings || c.wantsSolar) && (
                <div className="flex gap-2 mb-4">
                  {c.hasDrawings && <span className="text-[10px] rounded-full border border-accent/30 bg-accent/5 text-accent px-3 py-1">Has floor plans</span>}
                  {c.wantsSolar && <span className="text-[10px] rounded-full border border-primary/30 bg-primary/5 text-primary px-3 py-1">Wants solar</span>}
                </div>
              )}
              {c.message && <p className="text-sm text-foreground/60 italic mb-4">"{c.message}"</p>}
              <div className="flex flex-wrap gap-2">
                {["new", "in-progress", "quoted", "closed"].map(s => (
                  <button key={s} onClick={() => setStatus(c.id, s)}
                    className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.18em] transition-all ${c.status === s ? statusColor[s] : "border-border text-foreground/40 hover:border-accent/40"}`}>
                    {s}
                  </button>
                ))}
                <a href={`mailto:${c.email}?subject=Re: PanelRadient Quote Request&body=Dear ${c.name},%0D%0A%0D%0AThank you for your quote request for your ${c.projectType}${c.area ? ` (${c.area})` : ""}.%0D%0A%0D%0A`}
                  className="rounded-full border border-accent/40 bg-accent/5 text-accent px-3 py-1 text-[10px] uppercase tracking-[0.18em] hover:bg-accent hover:text-background transition-all ml-auto">
                  Reply by email
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Shared helpers ────────────────────────────────────────────────────────────
function FormCard({ title, onSave, onCancel, children, wide, busy }: { title: string; onSave: () => void; onCancel: () => void; children: React.ReactNode; wide?: boolean; busy?: boolean }) {
  return (
    <div className={`mb-8 rounded-2xl border border-accent/40 bg-surface/50 p-6 ${wide ? "max-w-3xl" : "max-w-xl"}`}>
      <h3 className="font-display text-xl mb-5">{title}</h3>
      <div className="space-y-4">{children}</div>
      <div className="mt-6 flex gap-3">
        <button onClick={onSave} disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-background font-medium hover:bg-accent/80 transition-all disabled:opacity-50">
          {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} Save
        </button>
        <button onClick={onCancel} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-foreground/60 hover:text-foreground transition-all">
          <X className="h-3.5 w-3.5" /> Cancel
        </button>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", textarea, rows = 4 }: { label: string; value: string; onChange: (v: string) => void; type?: string; textarea?: boolean; rows?: number }) {
  return (
    <div>
      <label className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">{label}</label>
      {textarea
        ? <textarea rows={rows} value={value} onChange={e => onChange(e.target.value)} className="w-full resize-none rounded-lg border border-border bg-surface/60 px-3 py-2.5 text-sm outline-none focus:border-accent font-mono" />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} className="w-full rounded-lg border border-border bg-surface/60 px-3 py-2.5 text-sm outline-none focus:border-accent" />
      }
    </div>
  );
}
