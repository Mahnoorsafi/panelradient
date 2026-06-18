
# Panel Radiant — Living Climate Architecture

A single-scene, scroll-driven 3D journey for hidden radiant heating/cooling panels. The user scrolls and the camera flies through a building → ceiling → pipes → exploded panel → room comfort → AI calculator. Aesthetic: deep forest green, emerald, warm beige, soft gold — premium eco-tech, Apple/Tesla cinematic register.

## Design system

Tokens added to `src/styles.css` (oklch equivalents of the supplied hexes):

- `--background` Deep Forest `#0E2A1D`
- `--surface` Dark Moss `#15261D`
- `--primary` Emerald `#1F7A53`
- `--accent` Soft Gold `#C7A76C`
- `--foreground` Warm Beige `#E6D8C3`
- Gradients: emerald→gold for headings, amber glow for winter, cyan glow for summer
- Typography: Instrument Serif (display, large hero), Inter Tight (body, UI), JetBrains Mono (data labels)
- Motion: GSAP ScrollTrigger pinning + Lenis smooth scroll; Framer Motion for UI; R3F for 3D

## Routes

Single primary route `/` (the cinematic journey). Supporting routes for SEO/deep-linking, each with its own `head()` meta:

- `/` — full 3D journey landing
- `/how-it-works`, `/technology`, `/applications`, `/projects`, `/configurator`, `/contact`
  These re-use scene fragments as static hero + content, so they load fast and are crawlable.

## The 3D journey (single canvas, pinned scroll)

One `<Canvas>` mounted full-viewport in the home route, pinned during the cinematic. Scroll progress drives a master timeline that animates camera, materials, particles, and HTML overlays.

Scenes in order:
1. **Arrival** — Exterior of a procedural modern villa. Volumetric fog, night lighting. Headline "Invisible Climate Control".
2. **X-Ray** — Walls dissolve via shader (alpha + fresnel edges). Hidden ceiling grid revealed.
3. **Winter flow** — Camera enters ceiling cavity. Amber particles travel along extruded pipe curves, heat radiates outward to furniture/floor (radial gradient lights). Toggle "Winter / Summer" switches palette and particle color.
4. **Summer flow** — Cyan particles absorbed back into panels. Room cools, no airflow lines.
5. **Exploded panel** — Camera pulls back; the 5-layer panel separates (gypsum, pipes+oxygen barrier, EPS, connectors, mount), each layer labeled with floating holographic callouts.
6. **Applications universe** — Camera orbits a low-poly city; buildings light up by type (homes, hotels, schools, hospitals, offices, industrial).
7. **Factory journey** — Drone-style dolly along a conveyor: raw materials → production → testing → delivery → installation.
8. **AI Configurator** — Camera lands on a holographic dashboard; the 3D model of the user's selected building updates live.

Built with React Three Fiber + drei (`<ScrollControls>`, `<useScroll>`, `<Instances>` for particles, custom shader materials). Geometry is procedural (no external Blender assets needed). Heavy work is offloaded with `useFrame` throttling and instanced meshes. A reduced-motion fallback shows a static cinematic image per section and disables the pin.

## WOW features

- **Interactive Climate Simulator** — Building type selector mutates the procedural model (footprint, floors, glazing) and re-runs the heat-load calc.
- **X-Ray toggle** — Drives a uniform on a custom shader to fade wall opacity and reveal pipe instances.
- **Dynamic Product Exploder** — A small standalone scene on `/technology`; scroll/drag controls explode amount.
- **AI Energy Calculator** (see below).
- **Live Language Morphing** — Custom `<MorphText>` component scrambles characters letter-by-letter (Framer Motion + a glitch interval) while i18n swaps the dictionary; the 3D scene keeps animating.

## AI Energy Calculator (Lovable Cloud + Lovable AI)

Hybrid as requested:
- **Client heuristic** (instant): heat load = area × ceiling height × climate factor × insulation factor; panels = load / panel output; cost = panels × unit price; savings vs gas baseline; ROI = cost / annual savings. Pure TS, runs on input change, drives the 3D dashboard numbers.
- **AI narrative** (Lovable AI): a `createServerFn` calls `google/gemini-3-flash-preview` via the AI Gateway with the user's inputs + heuristic outputs and returns a short tailored recommendation (system sizing rationale, climate notes, next steps). Streamed into the dashboard panel.
- Quote submissions persist to a Lovable Cloud `leads` table (name, email, inputs JSON, AI summary) with RLS allowing anon insert only.

Requires enabling **Lovable Cloud** (Supabase under the hood) for persistence and the AI Gateway key.

## Internationalization (EN, RO, DE, FR, IT, ES)

- `i18next` + `react-i18next` with JSON dictionaries under `src/locales/{lang}/common.json`.
- Language switcher in the top nav triggers `<MorphText>` morphing on every visible text node; persisted in `localStorage`; route `head()` meta also localized per language via a small helper.
- Initial translations authored in English then mirrored to the other 5 languages (concise marketing copy, ~150 keys).

## Page structure (home)

```
[Fixed nav: logo · sections · language · Quote]
[Pinned 3D canvas — 8 scenes driven by scroll]
[Overlay HTML per scene: headline, subcopy, CTAs, stat chips]
[Unpinned tail: Projects carousel · Testimonials · Quote form · Footer]
```

## Technical details

- **Stack**: TanStack Start (existing), R3F + drei + three, GSAP + ScrollTrigger, Lenis, Framer Motion, i18next, Tailwind v4.
- **Packages to add**: `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `@studio-freight/lenis`, `framer-motion`, `i18next`, `react-i18next`, `i18next-browser-languagedetector`, `ai`, `@ai-sdk/openai-compatible`, `zod`.
- **Server functions**: `src/lib/ai.functions.ts` (`generateRecommendation`), `src/lib/leads.functions.ts` (`submitLead`). AI provider helper in `src/lib/ai-gateway.server.ts`.
- **DB** (after enabling Lovable Cloud):
  - `leads(id, created_at, name, email, payload jsonb, ai_summary text)`
  - RLS: `anon` INSERT only; `service_role` ALL; no SELECT for anon.
- **Performance**: instanced particles (max 2k), DPR clamp 1–1.5, frameloop "demand" outside the pinned section, lazy-mount heavy scenes via Suspense, prefers-reduced-motion fallback.
- **SEO**: per-route `head()` with localized title/description, single H1 per route, JSON-LD `Organization` + `Product` on home.

## Build order

1. Design tokens, fonts, typography, nav shell, footer, base layout for all 7 routes with placeholder content.
2. R3F canvas scaffolding + Lenis + ScrollTrigger plumbing; scene 1 (arrival) + scene 2 (x-ray) end-to-end.
3. Scenes 3–7 (winter/summer/exploded/applications/factory), shared particle + shader utilities.
4. Configurator UI + client heuristic + 3D dashboard scene.
5. Enable Lovable Cloud → `leads` table + `submitLead` + AI `generateRecommendation` server fn → wire into configurator.
6. i18n: dictionaries for all 6 languages, `<MorphText>`, language switcher, localized meta.
7. Polish: reduced-motion fallback, mobile (simplified scenes, no pin), Lighthouse pass, JSON-LD, og:images per route.

## Scope notes & honest constraints

- We're on Cloudflare Workers via TanStack Start — not Next.js/FastAPI. The plan replaces those with TanStack server functions + Lovable Cloud, which fits the same product.
- 3D is procedural (shaders, primitives, instances). No photoreal Blender/Unreal assets — that level needs a 3D artist and is out of scope for code generation. The result will still be cinematic and unlike any HVAC competitor.
- This is a large build (~30–50 components, custom shaders, 6 locales). I'll ship it in the build order above so you can review after each milestone.
