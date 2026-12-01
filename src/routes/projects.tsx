import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, useEffect } from "react";
import { getProjects } from "@/lib/projects.server";
import {
  Home, Building2, Building, Briefcase, Hospital, GraduationCap,
  UtensilsCrossed, Factory, Clock, Ruler, Paintbrush, Sun, PackageCheck,
  FileUp, Loader2,
} from "lucide-react";
import install1 from "@/assets/install-1.mp4.asset.json";
import install2 from "@/assets/install-2.mp4.asset.json";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Applications — PanelRadient" },
      { name: "description", content: "Real radiant panel installations, application types, transparent pricing and a 10-day install timeline for 100 m² homes." },
      { property: "og:title", content: "Projects & Applications — PanelRadient" },
    ],
  }),
  errorComponent: () => <ProjectsPage />,
  component: ProjectsPage,
});

const APPS = [
  { Icon: Home,            label: "Homes",       desc: "Whole-house heating and cooling — zero visible equipment. Every wall stays free for design." },
  { Icon: Building2,       label: "Apartments",  desc: "Low-profile ceiling install fits standard floor heights. Zone control per unit." },
  { Icon: Building,        label: "Hotels",       desc: "Silent guest rooms, no rattling fan-coils, perfect sleeping conditions on every floor." },
  { Icon: Briefcase,       label: "Offices",      desc: "Uniform climate across open floors. No directional drafts. Higher occupant productivity." },
  { Icon: Hospital,        label: "Hospitals",    desc: "Hygienic — no forced air, no recirculated dust. Quiet recovery for patients." },
  { Icon: GraduationCap,  label: "Schools",      desc: "Stable temperatures and silent operation. Better learning environments." },
  { Icon: UtensilsCrossed, label: "Restaurants", desc: "Comfortable dining without overhead vents over tables." },
  { Icon: Factory,         label: "Industrial",   desc: "Large-area radiant heating where warm air rises too quickly with conventional systems." },
];

const PRICING = [
  { Icon: Clock,       t: "10 days for 100 m²",      d: "A typical home is fully fitted — ceiling grid, manifold, pressure test and finish — in roughly 10 working days." },
  { Icon: Ruler,       t: "Benchmarked to UK pricing", d: "Our base price is calibrated against electric radiant panels on the UK market, then optimised because our water system uses far less energy." },
  { Icon: Paintbrush,  t: "Plastering & painting",   d: "We apply a special low-stress plaster designed for radiant ceilings — no cracking, no long-term issues. Fixed price per m²." },
  { Icon: Sun,         t: "Optional solar add-on",   d: "We partner with solar installers to pair your radiant system with photovoltaic panels for a near zero-energy home." },
  { Icon: PackageCheck, t: "Smart climate device",   d: "An AI room-by-room controller can be added to any project. Fully optional — the system works perfectly without it." },
  { Icon: FileUp,      t: "Send your house plans",    d: "Upload your floor plans and we return a precise per-room estimate: panels, days, finishing and total cost." },
];

function ProjectsPage() {
  const getProjectsFn = useServerFn(getProjects);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.resolve()
      .then(() => getProjectsFn({}))
      .then((data) => {
        setProjects((data as any[]) ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="pt-24">
      {/* ── Hero ── */}
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-4">PROJECTS · APPLICATIONS · PRICING</div>
          <h1 className="font-display text-5xl leading-[1.0] md:text-7xl heading-gradient max-w-3xl">
            Endless applications. One quiet system.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/70">
            From a 290 m² villa to an 8,600 m² hotel — every project is sized from the architect's plans, installed by our own crews, and priced against the UK radiant-panel market.
          </p>
        </div>
      </section>

      {/* ── Application types ── */}
      <section className="px-6 pb-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-8 text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono">BUILT FOR EVERY SPACE</div>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {APPS.map(({ Icon, label, desc }) => (
              <div key={label} className="group bg-surface p-8 transition-colors hover:bg-surface-2">
                <Icon className="h-8 w-8 text-accent transition-transform group-hover:scale-110" />
                <div className="mt-6 font-display text-xl">{label}</div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Installation videos ── */}
      <section className="px-6 pb-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-6 text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono">FROM OUR SITES</div>
          <h2 className="font-display text-3xl md:text-5xl heading-gradient mb-3">Eco water radiant panels — installed.</h2>
          <p className="mb-8 max-w-xl text-sm text-foreground/60">Real footage from our crews. A 100 m² home is fully installed in roughly 10 days, including plastering and painting.</p>
          <div className="grid gap-6 md:grid-cols-2">
            {[install1, install2].map((v, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-border bg-surface/40">
                <video src={v.url} className="aspect-video w-full object-cover" controls muted loop playsInline preload="metadata" />
                <div className="border-t border-border p-4">
                  <div className="text-[10px] uppercase tracking-[0.25em] text-accent/70 font-mono">INSTALLATION #{String(i + 1).padStart(2, "0")}</div>
                  <div className="mt-1 font-display text-lg">Ceiling panel grid + manifold</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing model ── */}
      <section className="px-6 pb-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-8 text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono">HOW WE PRICE</div>
          <h2 className="font-display text-3xl md:text-5xl heading-gradient mb-8 max-w-3xl">A complete project, not just panels.</h2>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {PRICING.map(({ Icon, t, d }) => (
              <div key={t} className="group bg-surface p-8 transition-colors hover:bg-surface-2">
                <Icon className="h-7 w-7 text-accent transition-transform group-hover:scale-110" />
                <div className="mt-5 font-display text-xl leading-tight">{t}</div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-accent/40 bg-accent/5 p-6">
            <div>
              <div className="font-display text-2xl">Send us your house plans</div>
              <p className="mt-1 text-sm text-foreground/60">We'll return a per-room estimate, install timeline and a fixed all-inclusive price within 24 hours.</p>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-all hover:shadow-[0_10px_40px_-10px_rgba(199,167,108,0.8)]">
              Upload plans &amp; request quote
            </Link>
          </div>
        </div>
      </section>

      {/* ── Project case studies (MongoDB) ── */}
      <section className="px-6 pb-24 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-8 text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono">SELECTED PROJECTS</div>
          {loading ? (
            <div className="flex items-center gap-2 text-foreground/40 py-12"><Loader2 className="h-5 w-5 animate-spin" /> Loading projects…</div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => (
                <div key={p.id} className="group overflow-hidden rounded-2xl border border-border bg-surface/40 transition-all hover:border-accent/50 hover:bg-surface">
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.title} className="aspect-[4/3] w-full object-cover" />
                  ) : (
                    <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/30 via-surface to-accent/10">
                      <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
                        <defs><linearGradient id={`pg${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1F7A53" stopOpacity="0.4" /><stop offset="1" stopColor="#0E2A1D" stopOpacity="0.9" /></linearGradient></defs>
                        <rect width="400" height="300" fill={`url(#pg${i})`} />
                        {Array.from({ length: 5 }).map((_, r) => <rect key={r} x={50 + i * 10} y={70 + r * 30} width={300 - i * 10} height={20} fill="#C7A76C" opacity={0.15 + r * 0.05} />)}
                        {Array.from({ length: 12 }).map((_, c) => <rect key={c} x={60 + c * 24} y={80} width={6} height={170} fill="#E6D8C3" opacity={0.4} />)}
                      </svg>
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    </div>
                  )}
                  {p.savings && (
                    <div className="absolute right-4 top-4 rounded-full border border-accent/60 bg-background/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-accent backdrop-blur">
                      {p.savings} savings
                    </div>
                  )}
                  <div className="p-6">
                    <div className="font-display text-xl">{p.title}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.2em] text-foreground/50">{p.location}</div>
                    {p.description && <p className="mt-3 text-sm text-foreground/60 line-clamp-2">{p.description}</p>}
                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs">
                      <div><div className="text-[9px] uppercase tracking-[0.25em] text-foreground/40">Area</div><div className="mt-0.5 font-display text-lg tabular-nums">{p.area}</div></div>
                      <div><div className="text-[9px] uppercase tracking-[0.25em] text-foreground/40">Panels</div><div className="mt-0.5 font-display text-lg tabular-nums">{p.panels}</div></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
