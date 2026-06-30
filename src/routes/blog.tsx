import { createFileRoute, Link } from "@tanstack/react-router";
import { Newspaper, Flame, Droplets, ArrowRight } from "lucide-react";
import { MorphText } from "@/components/morph-text";
import { useTranslation } from "react-i18next";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog & News — Panel Radiant" },
      { name: "description", content: "UK heatwaves, the debate around banning air conditioning, and how water-based radiant ceiling panels offer a quieter, more efficient alternative." },
      { property: "og:title", content: "The UK is rethinking air conditioning — and we have the answer" },
      { property: "og:description", content: "Why hidden water radiant ceiling panels outperform electric AC during record European heatwaves." },
    ],
  }),
  component: BlogPage,
});

const POSTS = [
  {
    tag: "INDUSTRY · CLIMATE POLICY",
    title: "Why the UK is rethinking air conditioning during the 2026 heatwaves",
    excerpt:
      "Record-breaking summer temperatures across the UK have reopened the debate over conventional air conditioning. AC units consume large amounts of electricity, vent hot air into already overheating cities, and produce significant indirect CO₂ emissions. Several outlets and policy briefings have begun questioning whether the country should incentivise — or even restrict — new residential AC installations in favour of low-carbon cooling alternatives.",
    body: [
      "The UK is not built for heat. Most of the housing stock was designed to retain warmth, not shed it. As 40 °C summers become regular, families are buying split-unit air conditioners by the millions — devices that draw 1.5–3 kW each, push warm exhaust into already overheating streets, and rely on refrigerants with a high global warming potential.",
      "This is why journalists, climate researchers and policy-makers across the UK and EU are openly discussing limits on conventional AC: caps on refrigerants, mandatory efficiency labels, building-code incentives for passive cooling, and stricter rules around heat-pump retrofits.",
      "The conversation is not anti-cooling. It is anti-waste. The question being asked is simple: can we cool a home without burning more power and dumping more heat outside?",
    ],
    answer: {
      title: "Our answer: water, not air. Hidden in the ceiling.",
      points: [
        "Our radiant panels are installed inside the ceiling and use cool water — typically 16–18 °C — instead of electricity-hungry compressors blowing chilled air.",
        "There are no fans, no vents, no outdoor units pumping hot exhaust onto the street.",
        "The system uses up to 35 % less energy than a comparable air conditioner, and pairs naturally with solar panels for a near zero-energy home.",
        "Because it is invisible, it qualifies for the kind of low-impact cooling that future UK and EU regulations are likely to favour.",
      ],
    },
  },
  {
    tag: "INSTALLATION",
    title: "100 m² home, 10 days on site — what really happens",
    excerpt:
      "A complete eco water radiant panel installation for an average house — ceiling grid, manifold, pressure test, plastering and painting — fits inside a two-week site window. Here is the day-by-day breakdown.",
  },
  {
    tag: "PRICING",
    title: "Benchmarked against the UK electric panel market",
    excerpt:
      "Why we set our price using the UK electric radiant panel market as a reference, and how a water-based ceiling system can still come in lower because it consumes far less power.",
  },
];

function BlogPage() {
  const { t } = useTranslation();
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

      {/* Featured story */}
      <section className="px-6 pb-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <article className="overflow-hidden rounded-3xl border border-border bg-surface/40">
            <div className="grid lg:grid-cols-[1.1fr_1fr]">
              {/* Visual */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#C7A76C]/20 via-surface to-[#6BD3E6]/20 lg:aspect-auto">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <Flame className="absolute -left-12 -top-8 h-24 w-24 text-[#E6B470] opacity-80" />
                    <Droplets className="absolute -right-12 -bottom-8 h-24 w-24 text-[#6BD3E6] opacity-80" />
                    <div className="font-display text-7xl md:text-8xl heading-gradient text-center leading-none">
                      40°C<br /><span className="text-3xl text-foreground/50">UK · 2026</span>
                    </div>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </div>

              {/* Body */}
              <div className="p-8 lg:p-12">
                <div className="text-[10px] uppercase tracking-[0.3em] text-accent/70 font-mono">{POSTS[0].tag}</div>
                <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                  {POSTS[0].title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-foreground/70">{POSTS[0].excerpt}</p>

                <div className="mt-6 space-y-4 text-sm leading-relaxed text-foreground/65">
                  {POSTS[0].body!.map((p, i) => <p key={i}>{p}</p>)}
                </div>

                <div className="mt-8 rounded-2xl border border-accent/40 bg-accent/5 p-6">
                  <div className="font-display text-xl text-accent">{POSTS[0].answer!.title}</div>
                  <ul className="mt-3 space-y-2 text-sm text-foreground/75">
                    {POSTS[0].answer!.points.map((p, i) => (
                      <li key={i} className="flex gap-3"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{p}</li>
                    ))}
                  </ul>
                  <Link to="/configurator" className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-accent-foreground transition-all hover:shadow-[0_10px_30px_-10px_rgba(199,167,108,0.8)]">
                    See it on your building <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Other posts */}
      <section className="px-6 pb-24 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-8 text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono">MORE STORIES</div>
          <div className="grid gap-6 md:grid-cols-2">
            {POSTS.slice(1).map((p) => (
              <div key={p.title} className="rounded-2xl border border-border bg-surface/40 p-8 transition-all hover:border-accent/50 hover:bg-surface">
                <div className="text-[10px] uppercase tracking-[0.3em] text-accent/70 font-mono">{p.tag}</div>
                <div className="mt-3 font-display text-2xl leading-tight">{p.title}</div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/60">{p.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
