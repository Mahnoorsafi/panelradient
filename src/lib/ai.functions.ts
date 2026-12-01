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
    yearlySavingsGbp: z.number(),
    costGbp: z.number(),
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
- Computed: ${data.computed.panels} panels, ${data.computed.peakLoadKw.toFixed(1)} kW peak load, £${data.computed.costGbp.toLocaleString()} indicative install, £${data.computed.yearlySavingsGbp.toLocaleString()}/year savings, ${data.computed.roiYears.toFixed(1)} year payback, ${data.computed.co2Tons.toFixed(1)} t CO₂/yr reduction.

System recommendation requirements:
- Explain that radiant panels can provide heating and cooling with warm or cool water, without draughts or visible indoor equipment.
- Include ventilation with heat recovery and dehumidification when the mode is cooling or both, as required for reliable summer control.
- Include the TUDOR AVD6200 Plus/EVE6000 automation when appropriate, with remote control, radiant-ceiling-oriented management, temperature/humidity sensing and dew-point monitoring.
- Mention that the complete integrated machine can manage up to six system types.
- Product reference: modular fire-resistant plasterboard radiant panels with integrated multilayer pipe, manifold and independent electrothermal actuators; HO030 ventilation/dehumidification with air renewal and heat recovery; motorised humidity dampers; temperature/humidity and flow sensors.
- The source offer describes a separate 110.13 m² reference home (71.58 m² radiant panel area, 7.58 kW stated heating output pending supplier confirmation, 5.01 kW cooling output). Use these figures only as a clearly labelled reference, never as this user's calculated sizing.
- Do not present the supplied PDF's reference project prices as a quote for this project.

Tone: premium, calm, precise. Maximum 180 words.`;
}

function builtInFallback(data: z.infer<typeof InputSchema>): string {
  const lang = data.language;
  const mode = data.mode === "both" ? "heating and cooling" : data.mode === "heat" ? "heating" : "cooling";
  const panelStr = `${data.computed.panels} panels`;
  const savStr = `£${data.computed.yearlySavingsGbp.toLocaleString()}/year`;
  const roiStr = `${data.computed.roiYears.toFixed(1)} years`;

  const texts: Record<string, string> = {
    en: `Your ${data.area} m² ${data.buildingType} is well-suited to an integrated radiant ceiling system for ${mode}. With ${data.insulation} insulation in a ${data.climate} climate, ${panelStr} embedded in the ceiling will deliver even, draught-free comfort across all ${data.rooms} rooms. Integrated ventilation with heat recovery can supply fresh warm or cool air, while dehumidification supports summer cooling. TUDOR AVD6200 Plus with EVE6000 automation adds remote control, temperature/humidity sensing and dew-point monitoring, and can manage up to six system types. Indicative savings are ${savStr} with a ${roiStr} payback. We recommend a site visit to confirm sizing and controls.`,
    ro: `Clădirea dvs. de ${data.area} m² este potrivită pentru un sistem integrat de plafon radiant pentru ${mode}. În climat ${data.climate}, cele ${panelStr} dimensionate pentru izolația ${data.insulation} asigură confort uniform. Ventilația cu recuperare de căldură poate furniza aer proaspăt cald sau rece, iar dezumidificarea susține răcirea de vară. Automatizarea TUDOR AVD6200 Plus oferă control la distanță, senzori de temperatură/umiditate, monitorizarea punctului de rouă și gestionarea a până la șase tipuri de sisteme. Economii orientative: ${savStr}; amortizare: ${roiStr}. Recomandăm o vizită tehnică pentru confirmarea dimensionării.`,
    de: `Ihr ${data.area} m² großes ${data.buildingType} eignet sich für ein integriertes Strahlungsdeckensystem zum ${mode}. Bei ${data.insulation} Dämmung und ${data.climate}em Klima sorgen ${panelStr} für gleichmäßigen Komfort. Die Lüftung mit Wärmerückgewinnung kann frische warme oder kühle Luft zuführen; Entfeuchtung unterstützt die Kühlung im Sommer. Die TUDOR AVD6200 Plus-Automation bietet Fernsteuerung, Temperatur-/Feuchtesensoren, Taupunktüberwachung und die Verwaltung von bis zu sechs Systemtypen. Richtwert für Einsparungen: ${savStr}; Amortisation: ${roiStr}. Wir empfehlen einen Vor-Ort-Termin zur Auslegung.`,
    fr: `Votre ${data.buildingType} de ${data.area} m² convient à un système intégré de plafond rayonnant pour le ${mode}. Avec une isolation ${data.insulation} en climat ${data.climate}, ${panelStr} assurent un confort homogène. La ventilation avec récupération de chaleur peut fournir de l’air frais chaud ou froid ; la déshumidification accompagne le rafraîchissement estival. L’automatisation TUDOR AVD6200 Plus offre le contrôle à distance, des capteurs de température/humidité, le suivi du point de rosée et la gestion de six types de systèmes au maximum. Économies indicatives : ${savStr} ; retour : ${roiStr}. Une visite technique permettra de confirmer le dimensionnement.`,
    it: `Il vostro ${data.buildingType} di ${data.area} m² è adatto a un sistema integrato a soffitto radiante per ${mode}. Con isolamento ${data.insulation} e clima ${data.climate}, ${panelStr} garantiscono comfort uniforme. La ventilazione con recupero di calore può fornire aria fresca calda o fredda; la deumidificazione supporta il raffrescamento estivo. L’automazione TUDOR AVD6200 Plus offre controllo remoto, sensori di temperatura/umidità, monitoraggio del punto di rugiada e gestione fino a sei tipi di sistemi. Risparmio indicativo: ${savStr}; ammortamento: ${roiStr}. Consigliamo un sopralluogo per confermare il dimensionamento.`,
    es: `Su ${data.buildingType} de ${data.area} m² es adecuado para un sistema integrado de techo radiante para ${mode}. Con aislamiento ${data.insulation} en clima ${data.climate}, ${panelStr} ofrecen confort uniforme. La ventilación con recuperación de calor puede suministrar aire fresco caliente o frío; la deshumidificación ayuda con la refrigeración en verano. La automatización TUDOR AVD6200 Plus ofrece control remoto, sensores de temperatura/humedad, monitorización del punto de rocío y gestión de hasta seis tipos de sistemas. Ahorro orientativo: ${savStr}; amortización: ${roiStr}. Recomendamos una visita técnica para confirmar el dimensionamiento.`,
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
