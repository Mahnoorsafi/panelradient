import { useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { CinematicJourney } from "@/components/three/cinematic-journey";
import { ClientOnly } from "@/components/client-only";
import { MorphText } from "@/components/morph-text";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowDown, Snowflake, Flame, Wind, Volume2, Leaf, Wifi } from "lucide-react";

const SCENES = [
  { key: "arrival", icon: "01" },
  { key: "xray", icon: "02" },
  { key: "winter", icon: "03" },
  { key: "summer", icon: "04" },
  { key: "panel", icon: "05" },
  { key: "applications", icon: "06" },
  { key: "factory", icon: "07" },
  { key: "configurator", icon: "08" },
];

export function CinematicHero() {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [season, setSeason] = useState<"winter" | "summer">("winter");

  // Auto-switch season for scenes 3/4
  useEffect(() => {
    if (progress > 0.45 && progress < 0.6) setSeason("winter");
    else if (progress >= 0.6 && progress < 0.75) setSeason("summer");
  }, [progress]);

  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const total = containerRef.current.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / total));
      setProgress(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeScene = Math.min(SCENES.length - 1, Math.floor(progress * SCENES.length));

  return (
    <div ref={containerRef} className="relative" style={{ height: `${SCENES.length * 100}vh` }}>
      {/* Pinned canvas + overlay */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0a1f15]">
        <ClientOnly>
          <CinematicJourney progress={progress} season={season} />
        </ClientOnly>

        {/* Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#0E2A1D_100%)] opacity-70" />
        {/* Right-side gradient for text legibility on hero */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-background/85 via-background/40 to-transparent lg:w-[45%]" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" style={{ top: `${(progress * 100) % 100}%` }} />
        </div>

        {/* Scene-specific overlays */}
        <SceneOverlay sceneIndex={activeScene} progress={progress} season={season} setSeason={setSeason} />

        {/* Persistent scene navigator (right side) */}
        <div className="pointer-events-none absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
          {SCENES.map((s, i) => (
            <div key={s.key} className="flex items-center gap-3">
              <div className={`text-[10px] font-mono tracking-wider transition-all ${i === activeScene ? "text-accent" : "text-foreground/30"}`}>
                {s.icon}
              </div>
              <div className={`h-px transition-all ${i === activeScene ? "w-12 bg-accent" : "w-6 bg-foreground/20"}`} />
            </div>
          ))}
        </div>

        {/* Progress bar bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-foreground/10">
          <div className="h-full bg-gradient-to-r from-primary via-accent to-accent" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
    </div>
  );
}

function SceneOverlay({
  sceneIndex,
  progress,
  season,
  setSeason,
}: {
  sceneIndex: number;
  progress: number;
  season: "winter" | "summer";
  setSeason: (s: "winter" | "summer") => void;
}) {
  const { t } = useTranslation();
  const scene = SCENES[sceneIndex];

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {/* Top-left eyebrow always */}
      <div className="absolute left-6 top-24 lg:left-10">
        <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono">
          <MorphText text={t(`scenes.${scene.key}.label`)} duration={500} />
        </div>
      </div>

      {/* Scene 1: Arrival — Hero */}
      {sceneIndex === 0 && (
        <div className="pointer-events-auto absolute inset-x-6 top-1/2 -translate-y-1/2 lg:left-10 lg:inset-x-auto lg:max-w-[640px]">
          <div className="text-[10px] uppercase tracking-[0.35em] text-accent mb-4 font-mono">
            <MorphText text={t("hero.eyebrow")} />
          </div>
          <h1 className="font-display text-5xl leading-[0.95] tracking-tight md:text-7xl lg:text-[5.5rem]">
            <MorphText text={t("hero.title")} duration={800} as="span" className="heading-gradient" />
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/70">
            <MorphText text={t("hero.subtitle")} duration={700} />
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/technology"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_10px_40px_-10px_rgba(31,122,83,0.6)]"
            >
              {t("hero.ctaExplore")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/configurator"
              className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-accent/5 px-6 py-3 text-sm font-medium text-accent transition-all hover:bg-accent hover:text-accent-foreground"
            >
              {t("hero.ctaCalculate")}
            </Link>
          </div>
          <div className="mt-12 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-foreground/40">
            <ArrowDown className="h-3 w-3 animate-bounce" />
            {t("hero.scroll")}
          </div>
        </div>
      )}

      {/* Scene 2: X-Ray */}
      {sceneIndex === 1 && (
        <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 text-center lg:left-1/2 lg:right-auto lg:max-w-2xl lg:-translate-x-1/2">
          <h2 className="font-display text-4xl leading-tight md:text-6xl heading-gradient">
            <MorphText text={t("scenes.xray.headline")} />
          </h2>
        </div>
      )}

      {/* Scene 3-4: Winter / Summer with toggle */}
      {(sceneIndex === 2 || sceneIndex === 3) && (
        <div className="pointer-events-auto absolute inset-x-6 bottom-24 lg:bottom-auto lg:right-10 lg:top-1/2 lg:left-auto lg:max-w-md lg:-translate-y-1/2">
          <div className="rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur-xl ring-glow">
            <div className="mb-4 inline-flex rounded-full border border-border p-1">
              <button
                onClick={() => setSeason("winter")}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs uppercase tracking-[0.2em] transition-all ${
                  season === "winter" ? "bg-[var(--color-winter)]/20 text-[var(--color-winter)]" : "text-foreground/50"
                }`}
              >
                <Flame className="h-3 w-3" /> Heating
              </button>
              <button
                onClick={() => setSeason("summer")}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs uppercase tracking-[0.2em] transition-all ${
                  season === "summer" ? "bg-[var(--color-summer)]/20 text-[var(--color-summer)]" : "text-foreground/50"
                }`}
              >
                <Snowflake className="h-3 w-3" /> Cooling
              </button>
            </div>
            <h2 className="font-display text-3xl leading-tight md:text-4xl">
              <MorphText text={season === "winter" ? t("scenes.winter.headline") : t("scenes.summer.headline")} />
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/70">
              {season === "winter" ? t("scenes.winter.body") : t("scenes.summer.body")}
            </p>
            <div className="mt-5 flex items-end gap-6 border-t border-border pt-4">
              <div>
                <div className="text-[9px] uppercase tracking-[0.3em] text-foreground/40">Room Temp</div>
                <div className="font-display text-2xl tabular-nums" style={{ color: season === "winter" ? "var(--color-winter)" : "var(--color-summer)" }}>
                  {season === "winter" ? "21.5°C" : "24.0°C"}
                </div>
              </div>
              <div>
                <div className="text-[9px] uppercase tracking-[0.3em] text-foreground/40">Noise</div>
                <div className="font-display text-2xl tabular-nums text-foreground/80">0 dB</div>
              </div>
              <div>
                <div className="text-[9px] uppercase tracking-[0.3em] text-foreground/40">Airflow</div>
                <div className="font-display text-2xl tabular-nums text-foreground/80">0 m/s</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scene 5: Exploded panel */}
      {sceneIndex === 4 && (
        <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 lg:left-10 lg:max-w-md">
          <h2 className="font-display text-4xl leading-tight md:text-5xl heading-gradient">
            <MorphText text={t("scenes.panel.headline")} />
          </h2>
          <ol className="mt-6 space-y-2">
            {(t("scenes.panel.layers", { returnObjects: true }) as string[]).map((layer, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <span className="font-mono text-[10px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-px flex-1 bg-border" />
                <span className="text-foreground/80">{layer}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Scene 6: Applications */}
      {sceneIndex === 5 && (
        <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 lg:left-10 lg:max-w-3xl">
          <h2 className="font-display text-4xl leading-tight md:text-5xl heading-gradient mb-6">
            <MorphText text={t("scenes.applications.headline")} />
          </h2>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {Object.entries(t("scenes.applications.items", { returnObjects: true }) as Record<string, string>).map(([k, label]) => (
              <div key={k} className="rounded-xl border border-border bg-surface/40 p-4 backdrop-blur-sm transition-colors hover:border-accent/60">
                <div className="text-[10px] uppercase tracking-[0.25em] text-accent/70 font-mono">{String(Object.keys(t("scenes.applications.items", { returnObjects: true })).indexOf(k) + 1).padStart(2, "0")}</div>
                <div className="mt-2 text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scene 7: Factory */}
      {sceneIndex === 6 && (
        <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 text-center lg:left-1/2 lg:right-auto lg:max-w-3xl lg:-translate-x-1/2">
          <h2 className="font-display text-4xl leading-tight md:text-5xl heading-gradient mb-8">
            <MorphText text={t("scenes.factory.headline")} />
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs uppercase tracking-[0.2em]">
            {(t("scenes.factory.steps", { returnObjects: true }) as string[]).map((step, i, arr) => (
              <div key={i} className="flex items-center gap-2">
                <span className="rounded-full border border-accent/40 bg-accent/5 px-3 py-1.5 text-accent">{step}</span>
                {i < arr.length - 1 && <span className="text-accent/40">→</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scene 8: Configurator CTA */}
      {sceneIndex === 7 && (
        <div className="pointer-events-auto absolute inset-x-6 top-1/2 -translate-y-1/2 text-center lg:left-1/2 lg:right-auto lg:max-w-2xl lg:-translate-x-1/2">
          <h2 className="font-display text-4xl leading-tight md:text-6xl heading-gradient mb-6">
            <MorphText text={t("scenes.configurator.headline")} />
          </h2>
          <Link
            to="/configurator"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-medium text-accent-foreground transition-all hover:shadow-[0_10px_40px_-10px_rgba(199,167,108,0.8)]"
          >
            {t("hero.ctaCalculate")} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}

export function BenefitsStrip() {
  const { t } = useTranslation();
  const items: { key: string; Icon: typeof Flame }[] = [
    { key: "efficient", Icon: Leaf },
    { key: "invisible", Icon: Wifi },
    { key: "silent", Icon: Volume2 },
    { key: "year", Icon: Snowflake },
    { key: "even", Icon: Flame },
    { key: "healthy", Icon: Wind },
  ];
  return (
    <section className="border-y border-border bg-surface/30 px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 text-center">
          <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-4">THE BENEFITS</div>
          <h2 className="font-display text-3xl leading-tight md:text-5xl heading-gradient max-w-3xl mx-auto">
            {t("benefits.title")}
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3 lg:grid-cols-6">
          {items.map(({ key, Icon }) => (
            <div key={key} className="group bg-surface p-6 transition-colors hover:bg-surface-2">
              <Icon className="h-6 w-6 text-accent transition-transform group-hover:scale-110" />
              <div className="mt-5 text-sm font-medium uppercase tracking-wider">{t(`benefits.items.${key}.t`)}</div>
              <p className="mt-2 text-xs leading-relaxed text-foreground/60">{t(`benefits.items.${key}.d`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
