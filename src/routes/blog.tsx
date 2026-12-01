import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, useEffect } from "react";
import { Newspaper, ArrowRight, Loader2, MessageCircle, Send, ChevronLeft, Image as ImageIcon } from "lucide-react";
import { MorphText } from "@/components/morph-text";
import { useTranslation } from "react-i18next";
import { getPosts } from "@/lib/blog.server";
import { getApprovedComments, submitComment } from "@/lib/comments.server";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog & News — PanelRadient" },
      { name: "description", content: "UK heatwaves, the debate around banning air conditioning, and how water-based radiant ceiling panels offer a quieter, more efficient alternative." },
    ],
  }),
  errorComponent: () => <BlogPage />,
  component: BlogPage,
});

function BlogPage() {
  const { t } = useTranslation();
  const getPostsFn = useServerFn(getPosts);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<any>(null);

  useEffect(() => {
    Promise.resolve()
      .then(() => getPostsFn({}))
      .then((data) => {
        setPosts((data as any[]) ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (active) return <ArticleView post={active} onBack={() => setActive(null)} />;

  const featured = posts.find(p => p.featured) ?? posts[0];
  const rest = posts.filter(p => p.id !== featured?.id);

  return (
    <div className="pt-24">
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-4">
            <Newspaper className="h-3.5 w-3.5" /> <MorphText text={t("blog.eyebrow")} />
          </div>
          <h1 className="font-display text-5xl leading-[1.0] md:text-7xl heading-gradient max-w-4xl">
            <MorphText text={t("blog.title")} duration={800} />
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/70">
            <MorphText text={t("blog.subtitle")} duration={700} />
          </p>
        </div>
      </section>

      {loading ? (
        <div className="flex items-center justify-center py-24 text-foreground/40">
          <Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading articles…
        </div>
      ) : (
        <>
          {/* Featured */}
          {featured && (
            <section className="px-6 pb-16 lg:px-10">
              <div className="mx-auto max-w-[1400px]">
                <article
                  className="overflow-hidden rounded-3xl border border-border bg-surface/40 cursor-pointer group transition-all hover:border-accent/50"
                  onClick={() => setActive(featured)}
                >
                  <div className="grid lg:grid-cols-[1.1fr_1fr]">
                    <PostMedia post={featured} className="aspect-[4/3] lg:aspect-auto" />
                    <div className="p-8 lg:p-12">
                      <div className="text-[10px] uppercase tracking-[0.3em] text-accent/70 font-mono">{featured.category}</div>
                      <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl group-hover:text-accent transition-colors">{featured.title}</h2>
                      <p className="mt-4 text-base leading-relaxed text-foreground/70">{featured.excerpt}</p>
                      <div className="mt-6 flex items-center gap-3">
                        <span className="text-xs text-foreground/40">{featured.author} · {featured.publishedAt}</span>
                        <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-accent">
                          Read article <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </section>
          )}

          {/* Other posts */}
          {rest.length > 0 && (
            <section className="px-6 pb-24 lg:px-10">
              <div className="mx-auto max-w-[1400px]">
                <div className="mb-8 text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono">MORE STORIES</div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map(p => (
                    <div key={p.id}
                      className="group overflow-hidden rounded-2xl border border-border bg-surface/40 transition-all hover:border-accent/50 hover:bg-surface cursor-pointer"
                      onClick={() => setActive(p)}>
                      {(p.imageUrl || p.videoUrl) && <PostMedia post={p} className="aspect-video" />}
                      <div className="p-6">
                        <div className="text-[10px] uppercase tracking-[0.3em] text-accent/70 font-mono">{p.category}</div>
                        <div className="mt-3 font-display text-xl leading-tight group-hover:text-accent transition-colors">{p.title}</div>
                        <p className="mt-3 text-sm leading-relaxed text-foreground/60 line-clamp-3">{p.excerpt}</p>
                        <div className="mt-4 text-xs text-foreground/40">{p.author} · {p.publishedAt}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

function PostMedia({ post, className = "" }: { post: any; className?: string }) {
  if (post.videoUrl) {
    const isYoutube = /youtube\.com|youtu\.be/.test(post.videoUrl);
    if (isYoutube) {
      const id = post.videoUrl.match(/(?:v=|youtu\.be\/)([^&?]+)/)?.[1];
      return (
        <div className={`overflow-hidden bg-black ${className}`}>
          <iframe src={`https://www.youtube.com/embed/${id}`} className="w-full h-full" allow="autoplay; encrypted-media" allowFullScreen title={post.title} />
        </div>
      );
    }
    return (
      <video src={post.videoUrl} className={`w-full object-cover ${className}`} controls muted loop playsInline preload="metadata" />
    );
  }
  if (post.imageUrl) {
    return <img src={post.imageUrl} alt={post.title} className={`w-full object-cover ${className}`} />;
  }
  return (
    <div className={`bg-gradient-to-br from-primary/20 via-surface to-accent/10 flex items-center justify-center ${className}`}>
      <ImageIcon className="h-10 w-10 text-foreground/20" />
    </div>
  );
}

function ArticleView({ post, onBack }: { post: any; onBack: () => void }) {
  const getCommentsFn = useServerFn(getApprovedComments);
  const submitFn = useServerFn(submitComment);
  const [comments, setComments] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "", email: "", text: "" });
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    Promise.resolve()
      .then(() => getCommentsFn({ data: { postId: post.id } }))
      .then(c => setComments((c as any[]) ?? []))
      .catch(() => {});
  }, [post.id]);

  async function handleComment(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    try { await submitFn({ data: { postId: post.id, ...form } }); setSubmitted(true); }
    catch { setSubmitted(true); }
    finally { setBusy(false); }
  }

  return (
    <div className="pt-24">
      <div className="px-6 py-8 lg:px-10">
        <button onClick={onBack} className="inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-accent transition-colors mb-8">
          <ChevronLeft className="h-4 w-4" /> Back to Blog
        </button>
        <div className="mx-auto max-w-3xl">
          <div className="text-[10px] uppercase tracking-[0.3em] text-accent/70 font-mono mb-3">{post.category}</div>
          <h1 className="font-display text-4xl leading-tight md:text-5xl heading-gradient mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 mb-8">
            <span className="text-sm text-foreground/40">{post.author} · {post.publishedAt}</span>
            <button onClick={() => document.getElementById("comments")?.scrollIntoView({ behavior: "smooth" })}
              className="ml-auto inline-flex items-center gap-1.5 text-xs text-foreground/40 hover:text-accent transition-colors">
              <MessageCircle className="h-3.5 w-3.5" /> {comments.length} comment{comments.length !== 1 ? "s" : ""}
            </button>
          </div>

          {(post.imageUrl || post.videoUrl) && (
            <div className="mb-8 overflow-hidden rounded-2xl border border-border">
              <PostMedia post={post} className="w-full max-h-[480px]" />
            </div>
          )}

          <div className="prose prose-invert prose-sm max-w-none text-foreground/75 leading-relaxed space-y-4">
            {post.body?.split("\n\n").map((para: string, i: number) => {
              if (para.startsWith("## ")) return <h2 key={i} className="font-display text-2xl text-foreground mt-8 mb-3">{para.slice(3)}</h2>;
              if (para.startsWith("### ")) return <h3 key={i} className="font-display text-xl text-foreground mt-6 mb-2">{para.slice(4)}</h3>;
              if (para.startsWith("> ")) return <blockquote key={i} className="border-l-2 border-accent pl-4 italic text-foreground/60">{para.slice(2)}</blockquote>;
              if (para.includes("|")) return <div key={i} className="overflow-x-auto text-xs">{para}</div>;
              return <p key={i}>{para.replace(/\*\*([^*]+)\*\*/g, "$1")}</p>;
            })}
          </div>

          {/* Comments */}
          <div id="comments" className="mt-16 pt-10 border-t border-border">
            <div className="flex items-center gap-2 mb-6">
              <MessageCircle className="h-4 w-4 text-accent" />
              <span className="font-display text-xl">Comments ({comments.length})</span>
            </div>
            {comments.map(c => (
              <div key={c.id} className="mb-4 rounded-xl border border-border bg-surface/40 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-7 w-7 rounded-full bg-accent/20 flex items-center justify-center text-xs font-semibold text-accent">{c.name[0]?.toUpperCase()}</div>
                  <span className="text-sm font-medium">{c.name}</span>
                  <span className="text-xs text-foreground/40 ml-auto">{new Date(c.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-foreground/70">{c.text}</p>
              </div>
            ))}
            {submitted ? (
              <div className="rounded-xl border border-accent/30 bg-accent/5 p-5 text-sm text-accent">Thank you — your comment is pending review.</div>
            ) : (
              <form onSubmit={handleComment} className="mt-4 space-y-3 rounded-2xl border border-border bg-surface/40 p-6">
                <div className="text-sm font-medium mb-4">Leave a comment</div>
                <div className="grid grid-cols-2 gap-3">
                  <CommentField label="Name" value={form.name} onChange={v => setForm(p => ({ ...p, name: v }))} required />
                  <CommentField label="Email" type="email" value={form.email} onChange={v => setForm(p => ({ ...p, email: v }))} required />
                </div>
                <div>
                  <label className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">Message</label>
                  <textarea rows={3} value={form.text} onChange={e => setForm(p => ({ ...p, text: e.target.value }))} required
                    className="w-full resize-none rounded-lg border border-border bg-surface/60 px-3 py-2.5 text-sm outline-none focus:border-accent" />
                </div>
                <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs uppercase tracking-[0.18em] text-background font-medium disabled:opacity-50">
                  {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />} Submit
                </button>
              </form>
            )}
          </div>

          <div className="mt-8 text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-7 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_10px_40px_-10px_rgba(199,167,108,0.6)]">
              Request a quote for your building <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
      <div className="h-20" />
    </div>
  );
}

function CommentField({ label, value, onChange, type = "text", required }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} required={required}
        className="w-full rounded-lg border border-border bg-surface/60 px-3 py-2.5 text-sm outline-none focus:border-accent" />
    </div>
  );
}
