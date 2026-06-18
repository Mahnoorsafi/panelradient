import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Panel Radiant" },
      { name: "description", content: "Talk to our engineers. We design the radiant system for your building and send back a precise proposal." },
      { property: "og:title", content: "Contact — Panel Radiant" },
      { property: "og:description", content: "Talk to our engineers about your project." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", project: "House", message: "" });

  return (
    <div className="pt-24">
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-4">LET'S BUILD COMFORT TOGETHER</div>
            <h1 className="font-display text-5xl leading-[1.0] md:text-6xl heading-gradient">{t("contact.title")}</h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/70">{t("contact.subtitle")}</p>

            <div className="mt-12 space-y-5">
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
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-3xl border border-border bg-surface/40 p-8 backdrop-blur-xl ring-glow"
          >
            {sent ? (
              <div className="flex h-full min-h-[400px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-accent" />
                <h3 className="mt-4 font-display text-2xl">{t("contact.thanks")}</h3>
              </div>
            ) : (
              <div className="space-y-5">
                <Input label={t("contact.name")} value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                <Input label={t("contact.email")} type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                <div>
                  <label className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">{t("contact.project")}</label>
                  <select
                    value={form.project}
                    onChange={(e) => setForm({ ...form, project: e.target.value })}
                    className="w-full appearance-none rounded-lg border border-border bg-surface/60 px-3 py-3 text-sm outline-none transition-colors focus:border-accent"
                  >
                    {["House", "Apartment", "Office", "Hotel", "Hospital", "School", "Other"].map((p) => (
                      <option key={p} className="bg-surface">{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">{t("contact.message")}</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className="w-full resize-none rounded-lg border border-border bg-surface/60 px-3 py-3 text-sm outline-none transition-colors focus:border-accent"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_10px_40px_-10px_rgba(199,167,108,0.6)]"
                >
                  <Send className="h-4 w-4" />
                  {t("contact.send")}
                </button>
              </div>
            )}
          </form>
        </div>
      </section>
      <div className="h-12" />
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-border bg-surface/60 px-3 py-3 text-sm outline-none transition-colors focus:border-accent"
      />
    </div>
  );
}
