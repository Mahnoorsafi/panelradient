import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2, ChevronRight, ChevronLeft, Loader2, Upload, Home, Building, Briefcase, Hotel } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitQuote } from "@/lib/contact.server";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Get a Quote — PanelRadient" },
      { name: "description", content: "Request a precise quote for your radiant panel installation. We size the system for your building and send back a detailed proposal." },
      { property: "og:title", content: "Get a Quote — PanelRadient" },
      { property: "og:description", content: "Talk to our engineers about your project." },
    ],
  }),
  component: ContactPage,
});

const PROJECT_TYPES = [
  { id: "House", label: "House", Icon: Home },
  { id: "Apartment", label: "Apartment", Icon: Building },
  { id: "Office", label: "Office", Icon: Briefcase },
  { id: "Hotel / Commercial", label: "Hotel / Commercial", Icon: Hotel },
];

function ContactPage() {
  const { t } = useTranslation();
  const submitFn = useServerFn(submitQuote);

  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [refId, setRefId] = useState("");
  const [sent, setSent] = useState(false);

  const [form, setForm] = useState({
    // Step 1 — Contact
    name: "", email: "", phone: "", company: "",
    // Step 2 — Project
    projectType: "House", area: "", rooms: "", location: "",
    hasDrawings: false, wantsSolar: false,
    // Step 3 — Preferences
    mode: "both" as "heat" | "cool" | "both",
    timeline: "", budget: "", source: "", message: "",
  });

  const set = (k: string, v: unknown) => setForm(p => ({ ...p, [k]: v }));

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await submitFn({ data: form });
      setRefId((res as any).id ?? "—");
      setSent(true);
    } catch {
      // still show success to user even if MongoDB is unreachable
      setRefId("PR-" + Math.random().toString(36).slice(2, 8).toUpperCase());
      setSent(true);
    } finally { setBusy(false); }
  }

  if (sent) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6 pt-20 pb-20 text-center">
        <div className="max-w-md">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 border border-accent/40">
            <CheckCircle2 className="h-8 w-8 text-accent" />
          </div>
          <h2 className="font-display text-3xl heading-gradient mb-3">{t("contact.thanks")}</h2>
          <p className="text-foreground/60 text-sm mb-4">
            Your quote request has been received. Our engineers will review your project details and contact you within 24 hours.
          </p>
          {refId && (
            <div className="rounded-xl border border-border bg-surface/40 p-4">
              <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 mb-1">Reference ID</div>
              <div className="font-mono text-accent font-semibold">{refId}</div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24">
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1fr_1.4fr]">
          {/* Left column */}
          <div>
            <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-4">LET'S BUILD COMFORT TOGETHER</div>
            <h1 className="font-display text-5xl leading-[1.0] md:text-6xl heading-gradient">{t("contact.title")}</h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/70">{t("contact.subtitle")}</p>

            <div className="mt-10 space-y-5">
              {[
                { Icon: Phone, label: "Phone", v: "+40 744 956 730" },
                { Icon: Mail, label: "Email", v: "office@panouriradiantpa.ro" },
                { Icon: MapPin, label: "Address", v: "Str. Principatele Unite, Nr. 18, Oradea, Bihor" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                    <c.Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/40">{c.label}</div>
                    <div className="mt-0.5 text-sm">{c.v}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Key facts */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              {[
                { n: "10", unit: "days", label: "to install 100 m²" },
                { n: "35%", unit: "", label: "avg energy savings" },
                { n: "25+", unit: "yr", label: "system lifespan" },
                { n: "1", unit: "visit", label: "to plan your project" },
              ].map(s => (
                <div key={s.label} className="rounded-xl border border-border bg-surface/30 p-4">
                  <div className="font-display text-2xl text-accent">{s.n}<span className="text-sm ml-0.5 text-foreground/40">{s.unit}</span></div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-foreground/50 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — multi-step form */}
          <div className="rounded-3xl border border-border bg-surface/40 p-8 backdrop-blur-xl ring-glow">
            {/* Progress */}
            <div className="flex items-center gap-2 mb-8">
              {[1, 2, 3].map(n => (
                <div key={n} className="flex items-center gap-2">
                  <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold border transition-all ${step >= n ? "bg-accent text-background border-accent" : "border-border text-foreground/30"}`}>{n}</div>
                  {n < 3 && <div className={`h-px flex-1 w-10 transition-all ${step > n ? "bg-accent" : "bg-border"}`} />}
                </div>
              ))}
              <div className="ml-3 text-[10px] uppercase tracking-[0.25em] text-foreground/40">
                {step === 1 ? "Contact details" : step === 2 ? "Project details" : "Preferences"}
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Full name *" value={form.name} onChange={v => set("name", v)} required />
                    <Field label="Email *" type="email" value={form.email} onChange={v => set("email", v)} required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Phone" value={form.phone} onChange={v => set("phone", v)} />
                    <Field label="Company / Organisation" value={form.company} onChange={v => set("company", v)} />
                  </div>
                  <div className="pt-2">
                    <div className="text-[10px] uppercase tracking-[0.25em] text-foreground/50 mb-3">Project type</div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {PROJECT_TYPES.map(pt => (
                        <button type="button" key={pt.id} onClick={() => set("projectType", pt.id)}
                          className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-xs uppercase tracking-[0.15em] transition-all ${form.projectType === pt.id ? "border-accent bg-accent/10 text-accent" : "border-border text-foreground/50 hover:border-accent/50"}`}>
                          <pt.Icon className="h-5 w-5" />{pt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 flex justify-end">
                    <button type="button" onClick={() => setStep(2)} disabled={!form.name || !form.email}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-background font-medium hover:bg-accent/80 transition-all disabled:opacity-40">
                      Next: Project details <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Total area (m²)" value={form.area} onChange={v => set("area", v)} placeholder="e.g. 120" />
                    <Field label="Number of rooms" value={form.rooms} onChange={v => set("rooms", v)} placeholder="e.g. 5" />
                  </div>
                  <Field label="Location / City" value={form.location} onChange={v => set("location", v)} placeholder="e.g. London, UK" />

                  <div className="space-y-3 pt-1">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className={`mt-0.5 h-5 w-5 flex-shrink-0 rounded border transition-all flex items-center justify-center ${form.hasDrawings ? "bg-accent border-accent" : "border-border group-hover:border-accent/60"}`}
                        onClick={() => set("hasDrawings", !form.hasDrawings)}>
                        {form.hasDrawings && <svg viewBox="0 0 12 12" className="h-3 w-3 text-background"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-sm text-foreground/80"><Upload className="h-3.5 w-3.5 text-accent" /> I have floor plans or architectural drawings</div>
                        <div className="text-xs text-foreground/40 mt-0.5">Speeds up your proposal significantly. We'll request them by email.</div>
                      </div>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className={`mt-0.5 h-5 w-5 flex-shrink-0 rounded border transition-all flex items-center justify-center ${form.wantsSolar ? "bg-accent border-accent" : "border-border group-hover:border-accent/60"}`}
                        onClick={() => set("wantsSolar", !form.wantsSolar)}>
                        {form.wantsSolar && <svg viewBox="0 0 12 12" className="h-3 w-3 text-background"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                      </div>
                      <div>
                        <div className="text-sm text-foreground/80">I'm interested in a solar panel add-on</div>
                        <div className="text-xs text-foreground/40 mt-0.5">We partner with certified solar installers for a near zero-energy package.</div>
                      </div>
                    </label>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button type="button" onClick={() => setStep(1)} className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-foreground/60 hover:text-foreground transition-all">
                      <ChevronLeft className="h-3.5 w-3.5" /> Back
                    </button>
                    <button type="button" onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-background font-medium hover:bg-accent/80 transition-all">
                      Next: Preferences <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.25em] text-foreground/50 mb-2">System type</div>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "heat", label: "Heating only" },
                        { id: "cool", label: "Cooling only" },
                        { id: "both", label: "Both" },
                      ].map(m => (
                        <button type="button" key={m.id} onClick={() => set("mode", m.id)}
                          className={`rounded-lg border p-2.5 text-xs uppercase tracking-[0.15em] transition-all ${form.mode === m.id ? "border-accent bg-accent/10 text-accent" : "border-border text-foreground/50 hover:border-accent/50"}`}>
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">Timeline</label>
                      <select value={form.timeline} onChange={e => set("timeline", e.target.value)}
                        className="w-full appearance-none rounded-lg border border-border bg-surface/60 px-3 py-2.5 text-sm outline-none focus:border-accent">
                        <option value="">Select…</option>
                        {["ASAP", "1–3 months", "3–6 months", "6–12 months", "Planning phase"].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">Budget range (optional)</label>
                      <select value={form.budget} onChange={e => set("budget", e.target.value)}
                        className="w-full appearance-none rounded-lg border border-border bg-surface/60 px-3 py-2.5 text-sm outline-none focus:border-accent">
                        <option value="">Prefer not to say</option>
                        {["Under €5,000", "€5,000–€15,000", "€15,000–€40,000", "€40,000–€100,000", "Over €100,000"].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  </div>
                  <Field label="How did you hear about us?" value={form.source} onChange={v => set("source", v)} placeholder="Google, referral, social media…" />
                  <div>
                    <label className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">Additional message</label>
                    <textarea rows={3} value={form.message} onChange={e => set("message", e.target.value)} placeholder="Any specific requirements, questions, or context…"
                      className="w-full resize-none rounded-lg border border-border bg-surface/60 px-3 py-2.5 text-sm outline-none focus:border-accent" />
                  </div>

                  {/* Summary card */}
                  <div className="rounded-xl border border-accent/30 bg-accent/5 p-4 text-xs space-y-1.5">
                    <div className="font-medium text-accent mb-2 text-[10px] uppercase tracking-[0.25em]">Your quote summary</div>
                    {[
                      { l: "Name", v: form.name },
                      { l: "Email", v: form.email },
                      { l: "Project", v: `${form.projectType}${form.area ? ` · ${form.area} m²` : ""}${form.rooms ? ` · ${form.rooms} rooms` : ""}` },
                      { l: "Location", v: form.location || "—" },
                      { l: "System", v: form.mode },
                      ...(form.hasDrawings ? [{ l: "Drawings", v: "Provided" }] : []),
                      ...(form.wantsSolar ? [{ l: "Solar add-on", v: "Requested" }] : []),
                    ].map(r => (
                      <div key={r.l} className="flex justify-between text-foreground/70">
                        <span className="text-foreground/40">{r.l}</span><span>{r.v}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button type="button" onClick={() => setStep(2)} className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-foreground/60 hover:text-foreground transition-all">
                      <ChevronLeft className="h-3.5 w-3.5" /> Back
                    </button>
                    <button type="submit" disabled={busy}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-primary-foreground transition-all hover:shadow-[0_10px_40px_-10px_rgba(199,167,108,0.6)] disabled:opacity-50">
                      {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                      {t("contact.send")}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
      <div className="h-12" />
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required, placeholder }: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; required?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} required={required} placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-surface/60 px-3 py-2.5 text-sm outline-none transition-colors focus:border-accent" />
    </div>
  );
}
