import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Panel Radiant" },
      { name: "description", content: "Real buildings, real comfort: luxury residences, hotels, offices and hospitals across Europe." },
      { property: "og:title", content: "Projects — Panel Radiant" },
      { property: "og:description", content: "Featured radiant heating and cooling projects across Europe." },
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

function ProjectsPage() {
  return (
    <div className="pt-24">
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-4">REAL PROJECTS, REAL RESULTS</div>
          <h1 className="font-display text-5xl leading-[1.0] md:text-7xl heading-gradient max-w-3xl">
            Buildings that breathe quietly.
          </h1>
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <div key={p.t} className="group overflow-hidden rounded-2xl border border-border bg-surface/40 transition-all hover:border-accent/50 hover:bg-surface">
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/30 via-surface to-accent/10">
                {/* Procedural architectural placeholder */}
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
      </section>
    </div>
  );
}
