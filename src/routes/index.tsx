import { createFileRoute, Link } from "@tanstack/react-router";
import { CinematicHero, BenefitsStrip } from "@/components/cinematic-hero";
import { Configurator } from "@/components/configurator";
import { RoomScene } from "@/components/room-scene";
import { useTranslation } from "react-i18next";
import { AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PanelRadient — Invisible Climate Control" },
      { name: "description", content: "Hidden radiant heating and cooling panels for ceilings and walls. Premium European engineering. Travel through the system in a cinematic 3D journey." },
      { property: "og:title", content: "PanelRadient — Invisible Climate Control" },
      { property: "og:description", content: "Hidden radiant heating and cooling panels for ceilings and walls." },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  const { t } = useTranslation();
  return (
    <>
      <CinematicHero />
      <BenefitsStrip />

      {/* UK AC ban alert */}
      <div className="px-6 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Link to="/blog" className="group flex items-start gap-4 rounded-2xl border border-yellow-500/40 bg-yellow-500/5 p-5 transition-all hover:border-yellow-500/70 hover:bg-yellow-500/10">
            <AlertTriangle className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-yellow-400 font-mono mb-1">UK CLIMATE POLICY UPDATE</div>
              <div className="text-sm font-medium text-foreground/90 group-hover:text-foreground">
                The UK is debating restrictions on conventional air conditioning due to record 2026 heatwaves and carbon emissions.
              </div>
              <div className="text-xs text-foreground/50 mt-1">Our water radiant ceiling system uses up to 35% less energy with zero outdoor exhaust units. <span className="text-yellow-400 underline underline-offset-2">Read the article →</span></div>
            </div>
          </Link>
        </div>
      </div>

      {/* Room comfort visualizer */}
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 max-w-2xl">
            <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-3">FEEL THE DIFFERENCE</div>
            <h2 className="font-display text-4xl leading-tight md:text-5xl heading-gradient">
              Invisible comfort, visible results
            </h2>
            <p className="mt-4 text-base text-foreground/60">
              Switch between heating and cooling to see how the same ceiling panels create perfect indoor comfort year-round — no outdoor units, no noise.
            </p>
          </div>
          <RoomScene />
        </div>
      </section>

      <section id="config" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-12 max-w-2xl">
            <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-3">AI PROJECT CALCULATOR</div>
            <h2 className="font-display text-4xl leading-tight md:text-5xl heading-gradient">{t("config.title")}</h2>
            <p className="mt-4 text-base text-foreground/60">{t("config.subtitle")}</p>
          </div>
          <Configurator />
        </div>
      </section>
    </>
  );
}
