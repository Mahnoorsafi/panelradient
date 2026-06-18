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

export const generateRecommendation = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("Missing LOVABLE_API_KEY");

    const { createLovableAiGatewayProvider } = await import("./ai-gateway.server");
    const { generateText } = await import("ai");

    const gateway = createLovableAiGatewayProvider(key);
    const model = gateway("google/gemini-3-flash-preview");

    const langNames: Record<string, string> = {
      en: "English", ro: "Romanian", de: "German", fr: "French", it: "Italian", es: "Spanish",
    };

    const prompt = `You are a senior radiant-systems engineer at Panel Radiant. Write a concise, confident recommendation in ${langNames[data.language] ?? "English"} (3 short paragraphs, no headings, no bullet points, no markdown). Cover:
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

    const result = await generateText({ model, prompt });
    return { text: result.text };
  });
