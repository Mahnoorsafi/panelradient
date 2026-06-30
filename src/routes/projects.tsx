import { createFileRoute, Link } from "@tanstack/react-router";
import { FileUp, Clock, Paintbrush, Sun, PackageCheck, Ruler } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Pricing — Panel Radiant" },
      { name: "description", content: "Eco water radiant panels — installation in ~10 days for a 100 m² home. Pricing benchmarked against UK electric radiant panels, with plastering, painting and optional solar integration." },
      { property: "og:title", content: "Projects & Pricing — Panel Radiant" },
      { property: "og:description", content: "Featured radiant heating and cooling projects, transparent pricing model and house-plan based estimates." },
    ],
  }),
  component: ProjectsPage,
});

const PROJECTS = [
  { t: "Modern Villa", loc: "Cluj-Napoca, RO", area: "290 m²", panels: 96, savings: "37%" },
  { t: "Business Center", loc: "Bucharest, RO", area: "4,200 m²", panels: 1320, savings: "32%" },
  { t: "Hotel Complex", loc: "Brașov, RO", area: "8,600 m²", panels: 2740, savings: "35%" },
  { t: "Private Hospital", loc: "Timișoara, RO", area: "6,100 m²", panels: 1980, savings: "29%" },
  { t: "Cliffside Residence", loc: "Sinaia, RO", area: "420 m²", panels: 140, savings: "41%" },
  { t: "Coworking Loft", loc: "Oradea, RO", area: "1,100 m²", panels: 360, savings: "34%" },
];

const PRICING_BLOCKS = [
  {
    Icon: Clock,
    t: "10 days to install 100 m²",
    d: "A typical 100 m² home is fully fitted with the eco water radiant panel system in roughly 10 working days — ceiling grid, manifold, pressure test and finish.",
  },
  {
    Icon: Ruler,
    t: "Benchmarked to UK pricing",
    d: "Our base price is calibrated against electric radiant panels already sold on the UK market, then optimised because our water-based system is more efficient and uses less electricity.",
  },
  {
    Icon: Paintbrush,
    t: "Plastering & painting included",
    d: "We apply a special low-stress plaster and finish coat designed for radiant ceilings — no cracking, no long-term issues. Charged at a fixed price per square metre.",
  },
  {
    Icon: Sun,
    t: "Optional solar integration",
    d: "We partner with solar installers — or our own trained team — to pair the radiant system with photovoltaic panels for a near zero-energy home.",
  },
  {
    Icon: PackageCheck,
    t: "Smart climate device — optional",
    d: "An AI room-by-room climate controller can be added to any project. It is fully optional — the system works perfectly without it.",
  },
  {
    Icon: FileUp,
    t: "Send your house plans",
    d: "Upload your floor plans and we return a precise per-room estimate: panels needed, days on site, finishing surface, optional solar and total cost.",
  },
];

function ProjectsPage() {
  return (
    <div className="pt-24">
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-4">REAL PROJECTS · TRANSPARENT PRICING</div>
          <h1 className="font-display text-5xl leading-[1.0] md:text-7xl heading-gradient max-w-3xl">
            Buildings that breathe quietly.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-foreground/70">
            From a 290 m² villa to an 8 600 m² hotel — every project is sized from the architect's plans, installed by our own crews, and priced against the UK radiant-panel market.
          </p>
        </div>
      </section>

      {/* PRICING MODEL */}
      <section className="px-6 pb-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10">
            <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-3">HOW WE PRICE</div>
            <h2 className="font-display text-3xl md:text-5xl heading-gradient max-w-3xl">A complete project, not just panels.</h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {PRICING_BLOCKS.map(({ Icon, t, d }) => (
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
              <p className="mt-1 text-sm text-foreground/60">We'll return a per-room estimate, install timeline and a fixed all-inclusive price.</p>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-all hover:shadow-[0_10px_40px_-10px_rgba(199,167,108,0.8)]">
              Upload plans & request quote
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-8 text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono">SELECTED PROJECTS</div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p, i) => (
              <div key={p.t} className="group overflow-hidden rounded-2xl border border-border bg-surface/40 transition-all hover:border-accent/50 hover:bg-surface">
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/30 via-surface to-accent/10">
                  <div className="absolute inset-0">
                    <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
                      <defs>
                        <linearGradient id={`g${i}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#1F7A53" stopOpacity="0.4" />
                          <stop offset="1" stopColor="#0E2A1D" stopOpacity="0.9" />
                        </linearGradient>
                      </defs>
                      <rect width="400" height="300" fill={`url(#g${i})`} />
                      {Array.from({ length: 5 }).map((_, r) => (
                        <rect key={r} x={50 + i * 10} y={70 + r * 30} width={300 - i * 10} height={20} fill="#C7A76C" opacity={0.15 + r * 0.05} />
                      ))}
                      {Array.from({ length: 12 }).map((_, c) => (
                        <rect key={c} x={60 + c * 24} y={80} width={6} height={170} fill="#E6D8C3" opacity={0.4} />
                      ))}
                    </svg>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  <div className="absolute right-4 top-4 rounded-full border border-accent/60 bg-background/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-accent backdrop-blur">
                    {p.savings} savings
                  </div>
                </div>
                <div className="p-6">
                  <div className="font-display text-xl">{p.t}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-foreground/50">{p.loc}</div>
                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 text-xs">
                    <div>
                      <div className="text-[9px] uppercase tracking-[0.25em] text-foreground/40">Area</div>
                      <div className="mt-0.5 font-display text-lg tabular-nums">{p.area}</div>
                    </div>
                    <div>
                      <div className="text-[9px] uppercase tracking-[0.25em] text-foreground/40">Panels</div>
                      <div className="mt-0.5 font-display text-lg tabular-nums">{p.panels}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
