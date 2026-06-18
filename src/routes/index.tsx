import { createFileRoute } from "@tanstack/react-router";
import { CinematicHero, BenefitsStrip } from "@/components/cinematic-hero";
import { Configurator } from "@/components/configurator";
import { useTranslation } from "react-i18next";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Panel Radiant — Invisible Climate Control" },
      { name: "description", content: "Hidden radiant heating and cooling panels for ceilings and walls. Premium European engineering. Travel through the system in a cinematic 3D journey." },
      { property: "og:title", content: "Panel Radiant — Invisible Climate Control" },
      { property: "og:description", content: "Hidden radiant heating and cooling panels for ceilings and walls. Travel through the system in a cinematic 3D journey." },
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
