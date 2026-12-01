import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useServerFn } from "@tanstack/react-start";
import { calculate, formatPound, type ConfigInput, type ConfigResult, type BuildingType, type Insulation, type Climate, type Mode } from "@/lib/calculator";
import { generateRecommendation } from "@/lib/ai.functions";
import { Sparkles, Loader2, ArrowRight } from "lucide-react";

const BUILDING_TYPES: BuildingType[] = ["house", "apartment", "office", "hotel", "hospital", "school"];
const INSULATIONS: Insulation[] = ["low", "medium", "high", "passive"];
const CLIMATES: Climate[] = ["mild", "moderate", "cold", "alpine"];
const MODES: Mode[] = ["heat", "cool", "both"];

export function Configurator() {
  const { t, i18n } = useTranslation();
  const generateFn = useServerFn(generateRecommendation);

  const [input, setInput] = useState<ConfigInput>({
    buildingType: "house",
    area: 150,
    ceiling: 2.7,
    rooms: 5,
    insulation: "medium",
    climate: "moderate",
    mode: "both",
  });

  const result: ConfigResult = calculate(input);
  const [aiText, setAiText] = useState<string>("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(false);

  const update = <K extends keyof ConfigInput>(k: K, v: ConfigInput[K]) => setInput((p) => ({ ...p, [k]: v }));

  const requestAi = async () => {
    setAiLoading(true);
    setAiError(false);
    setAiText("");
    try {
      const res = await generateFn({
        data: {
          ...input,
          language: i18n.language.split("-")[0],
          computed: result,
        },
      });
      setAiText(res.text);
    } catch (e) {
      console.error(e);
      setAiError(true);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      {/* INPUTS */}
      <div className="rounded-2xl border border-border bg-surface/40 p-8 backdrop-blur-xl">
        <div className="grid gap-6 md:grid-cols-2">
          <Field label={t("config.buildingType")}>
            <select
              value={input.buildingType}
              onChange={(e) => update("buildingType", e.target.value as BuildingType)}
              className={selectCls}
            >
              {BUILDING_TYPES.map((b) => (
                <option key={b} value={b} className="bg-surface">
                  {t(`config.types.${b}`)}
                </option>
              ))}
            </select>
          </Field>

          <Field label={`${t("config.area")} — ${input.area} m²`}>
            <input
              type="range" min={30} max={2000} step={10}
              value={input.area}
              onChange={(e) => update("area", Number(e.target.value))}
              className={rangeCls}
            />
          </Field>

          <Field label={`${t("config.ceiling")} — ${input.ceiling} m`}>
            <input
              type="range" min={2.2} max={5} step={0.1}
              value={input.ceiling}
              onChange={(e) => update("ceiling", Number(e.target.value))}
              className={rangeCls}
            />
          </Field>

          <Field label={`${t("config.rooms")} — ${input.rooms}`}>
            <input
              type="range" min={1} max={50} step={1}
              value={input.rooms}
              onChange={(e) => update("rooms", Number(e.target.value))}
              className={rangeCls}
            />
          </Field>

          <Field label={t("config.insulation")}>
            <select value={input.insulation} onChange={(e) => update("insulation", e.target.value as Insulation)} className={selectCls}>
              {INSULATIONS.map((i) => <option key={i} value={i} className="bg-surface">{t(`config.insulationLevels.${i}`)}</option>)}
            </select>
          </Field>

          <Field label={t("config.climate")}>
            <select value={input.climate} onChange={(e) => update("climate", e.target.value as Climate)} className={selectCls}>
              {CLIMATES.map((c) => <option key={c} value={c} className="bg-surface">{t(`config.climates.${c}`)}</option>)}
            </select>
          </Field>

          <Field label={t("config.mode")} full>
            <div className="grid grid-cols-3 gap-2">
              {MODES.map((m) => (
                <button
                  key={m}
                  onClick={() => update("mode", m)}
                  className={`rounded-lg border px-3 py-2.5 text-xs uppercase tracking-wider transition-all ${
                    input.mode === m ? "border-accent bg-accent/15 text-accent" : "border-border text-foreground/60 hover:border-accent/50"
                  }`}
                >
                  {t(`config.modes.${m}`)}
                </button>
              ))}
            </div>
          </Field>
        </div>

        <button
          onClick={requestAi}
          disabled={aiLoading}
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:shadow-[0_10px_40px_-10px_rgba(199,167,108,0.6)] disabled:opacity-60"
        >
          {aiLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {aiLoading ? t("config.aiPending") : t("config.aiTitle")}
        </button>
      </div>

      {/* RESULTS */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Stat label={t("config.results.panels")} value={`${result.panels}`} accent />
          <Stat label={t("config.results.load")} value={`${result.peakLoadKw.toFixed(1)} kW`} />
          <Stat label={t("config.results.savings")} value={formatPound(result.yearlySavingsGbp)} accent />
          <Stat label={t("config.results.cost")} value={formatPound(result.costGbp)} />
          <Stat label={t("config.results.roi")} value={`${result.roiYears.toFixed(1)} y`} />
          <Stat label={t("config.results.co2")} value={`${result.co2Tons.toFixed(1)} t/y`} />
        </div>

        <div className="rounded-2xl border border-accent/30 bg-gradient-to-br from-surface/80 to-primary/10 p-6 backdrop-blur-xl">
          <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-accent">
            <Sparkles className="h-3 w-3" /> {t("config.aiTitle")}
          </div>
          {aiText && <p className="text-sm leading-relaxed text-foreground/85 whitespace-pre-line">{aiText}</p>}
          {!aiText && !aiLoading && !aiError && (
            <p className="text-sm leading-relaxed text-foreground/50">
              Click <span className="text-accent">{t("config.aiTitle")}</span> to generate a tailored recommendation for this configuration.
            </p>
          )}
          {aiLoading && <p className="text-sm text-foreground/70">{t("config.aiPending")}</p>}
          {aiError && <p className="text-sm text-destructive/80">{t("config.aiError")}</p>}
        </div>

        <a
          href="/contact"
          className="group flex items-center justify-between rounded-2xl border border-border bg-surface/40 p-6 transition-all hover:border-accent/60 hover:bg-surface"
        >
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-accent/70">{t("config.requestQuote")}</div>
            <div className="mt-1 font-display text-xl">Talk to an engineer</div>
          </div>
          <ArrowRight className="h-5 w-5 text-accent transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
}

const selectCls =
  "w-full appearance-none rounded-lg border border-border bg-surface/60 px-3 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-accent";
const rangeCls =
  "h-1 w-full cursor-pointer appearance-none rounded-full bg-border accent-[var(--color-accent)]";

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <div className={full ? "md:col-span-2" : undefined}>
      <label className="mb-2 block text-[10px] uppercase tracking-[0.25em] text-foreground/50">{label}</label>
      {children}
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 transition-all ${accent ? "border-accent/40 bg-gradient-to-br from-accent/10 to-primary/5" : "border-border bg-surface/40"}`}>
      <div className="text-[9px] uppercase tracking-[0.3em] text-foreground/50">{label}</div>
      <div className={`mt-2 font-display text-2xl tabular-nums ${accent ? "text-accent text-glow-gold" : "text-foreground"}`}>{value}</div>
    </div>
  );
}
