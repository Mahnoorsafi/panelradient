import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const InputSchema = z.object({
  buildingType: z.string(),
  area: z.number(),
  ceiling: z.number(),
  rooms: z.number(),
  insulation: z.enum(["low", "medium", "high", "passive"]),
  climate: z.enum(["mild", "moderate", "cold", "alpine"]),
  mode: z.enum(["heat", "cool", "both"]),
  language: z.string().default("en"),
  computed: z.object({
    panels: z.number(),
    peakLoadKw: z.number(),
    yearlySavingsEur: z.number(),
    costEur: z.number(),
    roiYears: z.number(),
    co2Tons: z.number(),
  }),
});

const langNames: Record<string, string> = {
  en: "English", ro: "Romanian", de: "German", fr: "French", it: "Italian", es: "Spanish",
};

function buildPrompt(data: z.infer<typeof InputSchema>) {
  return `You are a senior radiant-systems engineer at PanelRadient. Write a concise, confident recommendation in ${langNames[data.language] ?? "English"} (3 short paragraphs, no headings, no bullet points, no markdown). Cover:
1) Why this configuration fits the building.
2) One or two technical sizing notes specific to the climate and insulation.
3) A short next-step suggestion (visit, technical drawing, sample install).

Inputs:
- Building: ${data.buildingType}, ${data.area} m², ${data.rooms} rooms, ${data.ceiling} m ceilings
- Insulation: ${data.insulation}
- Climate: ${data.climate}
- Mode: ${data.mode}
- Computed: ${data.computed.panels} panels, ${data.computed.peakLoadKw.toFixed(1)} kW peak load, €${data.computed.costEur.toLocaleString()} install, €${data.computed.yearlySavingsEur.toLocaleString()}/year savings, ${data.computed.roiYears.toFixed(1)} year payback, ${data.computed.co2Tons.toFixed(1)} t CO₂/yr reduction.

Tone: premium, calm, precise. Maximum 140 words.`;
}

function builtInFallback(data: z.infer<typeof InputSchema>): string {
  const lang = data.language;
  const mode = data.mode === "both" ? "heating and cooling" : data.mode === "heat" ? "heating" : "cooling";
  const panelStr = `${data.computed.panels} panels`;
  const savStr = `€${data.computed.yearlySavingsEur.toLocaleString()}/year`;
  const roiStr = `${data.computed.roiYears.toFixed(1)} years`;

  const texts: Record<string, string> = {
    en: `Your ${data.area} m² ${data.buildingType} is well-suited to a water radiant panel system for ${mode}. With ${data.insulation} insulation in a ${data.climate} climate, ${panelStr} embedded in the ceiling will deliver even, draught-free comfort across all ${data.rooms} rooms. Expected energy savings reach ${savStr} with a payback of ${roiStr}. We recommend scheduling a site visit so our engineers can verify ceiling profiles and manifold placement before issuing your final technical drawing.`,
    ro: `${data.buildingType.charAt(0).toUpperCase() + data.buildingType.slice(1)}ul dvs. de ${data.area} m² este ideal pentru un sistem radiant cu apă pentru ${mode}. Cu izolație ${data.insulation} și climat ${data.climate}, ${panelStr} instalate în tavan vor asigura confort uniform în toate cele ${data.rooms} camere. Economiile estimate sunt de ${savStr} cu o perioadă de recuperare de ${roiStr}. Recomandăm o vizită tehnică pentru a verifica profilul tavanului înainte de planul final.`,
    de: `Ihr ${data.area} m² großes ${data.buildingType} eignet sich hervorragend für ein Strahlungspaneel-System zur ${mode}. Mit ${data.insulation} Dämmung und ${data.climate}em Klima sorgen ${panelStr} für gleichmäßigen Komfort in allen ${data.rooms} Räumen. Jährliche Einsparungen: ${savStr}, Amortisationszeit: ${roiStr}. Wir empfehlen eine Vor-Ort-Besichtigung zur Prüfung der Deckenprofile.`,
    fr: `Votre ${data.buildingType} de ${data.area} m² est idéal pour un système de panneaux rayonnants à eau pour ${mode}. Avec une isolation ${data.insulation} en climat ${data.climate}, ${panelStr} encastrés au plafond offriront un confort homogène dans toutes les ${data.rooms} pièces. Économies estimées : ${savStr}, retour sur investissement : ${roiStr}. Nous recommandons une visite technique pour valider les profils de plafond.`,
    it: `Il vostro ${data.buildingType} di ${data.area} m² è ideale per un sistema a pannelli radianti ad acqua per ${mode}. Con isolamento ${data.insulation} in clima ${data.climate}, ${panelStr} a soffitto garantiranno comfort uniforme in tutti i ${data.rooms} ambienti. Risparmio stimato: ${savStr}, ritorno: ${roiStr}. Consigliamo una visita tecnica per verificare i profili del soffitto.`,
    es: `Su ${data.buildingType} de ${data.area} m² es ideal para un sistema de paneles radiantes de agua para ${mode}. Con aislamiento ${data.insulation} en clima ${data.climate}, ${panelStr} en el techo proporcionarán confort uniforme en las ${data.rooms} habitaciones. Ahorro estimado: ${savStr}, retorno: ${roiStr}. Recomendamos una visita técnica para verificar los perfiles del techo.`,
  };
  return texts[lang] ?? texts.en;
}

export const generateRecommendation = createServerFn({ method: "POST" })
  .validator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data }) => {
    const prompt = buildPrompt(data);

    // 1 — Try Groq (free)
    const groqKey = process.env.GROQ_API_KEY;
    if (groqKey) {
      try {
        const { createOpenAICompatible } = await import("@ai-sdk/openai-compatible");
        const { generateText } = await import("ai");
        const groq = createOpenAICompatible({ name: "groq", baseURL: "https://api.groq.com/openai/v1", apiKey: groqKey });
        const result = await generateText({ model: groq("llama-3.3-70b-versatile"), prompt });
        return { text: result.text };
      } catch { /* fall through */ }
    }

    // 2 — Try Lovable gateway
    const lovableKey = process.env.LOVABLE_API_KEY;
    if (lovableKey) {
      try {
        const { createLovableAiGatewayProvider } = await import("./ai-gateway.server");
        const { generateText } = await import("ai");
        const gateway = createLovableAiGatewayProvider(lovableKey);
        const result = await generateText({ model: gateway("google/gemini-3-flash-preview"), prompt });
        return { text: result.text };
      } catch { /* fall through */ }
    }

    // 3 — Built-in multilingual fallback (no API key needed)
    return { text: builtInFallback(data) };
  });
