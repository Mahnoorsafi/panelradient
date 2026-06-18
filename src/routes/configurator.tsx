import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Configurator } from "@/components/configurator";

export const Route = createFileRoute("/configurator")({
  head: () => ({
    meta: [
      { title: "AI Energy Calculator — Panel Radiant" },
      { name: "description", content: "Tell us about your building. We model panels, peak load, cost, savings and payback — instantly, with an AI-tailored recommendation." },
      { property: "og:title", content: "AI Energy Calculator — Panel Radiant" },
      { property: "og:description", content: "Instant project estimate with AI recommendation." },
    ],
  }),
  component: ConfiguratorPage,
});

function ConfiguratorPage() {
  const { t } = useTranslation();
  return (
    <div className="pt-24">
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-4">AI PROJECT CALCULATOR</div>
          <h1 className="font-display text-5xl leading-[1.0] md:text-7xl heading-gradient max-w-3xl">
            {t("config.title")}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-foreground/70">{t("config.subtitle")}</p>
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Configurator />
        </div>
      </section>
    </div>
  );
}
