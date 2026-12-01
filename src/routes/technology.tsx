import { createFileRoute } from "@tanstack/react-router";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense, useState } from "react";
import { ExplodedPanel } from "@/components/three/exploded-panel";
import { EUR_TO_GBP, formatPound } from "@/lib/calculator";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "The Panel Technology — Panel Radiant" },
      { name: "description", content: "Five engineered layers: fire-resistant gypsum, oxygen-barrier water pipes, EPS insulation, quick connectors, and mounting structure." },
      { property: "og:title", content: "The Panel Technology — Panel Radiant" },
      { property: "og:description", content: "Five engineered layers built for performance and silent comfort." },
    ],
  }),
  component: TechPage,
});

const LAYERS = [
  { n: "01", t: "Fire-resistant gypsum board", d: "Class A1 non-combustible surface. Holds the radiant heat without dust accumulation." },
  { n: "02", t: "Water pipes with oxygen barrier", d: "Cross-linked polyethylene pipes (PE-Xa) with EVOH oxygen barrier — long lifespan, no corrosion in the loop." },
  { n: "03", t: "EPS insulation (high density)", d: "200 ESP graphite-enhanced foam directs all radiant output downward into the room." },
  { n: "04", t: "Quick connectors", d: "Pre-fitted quick-connect manifolds cut installation time and eliminate field-leak risk." },
  { n: "05", t: "Mounting structure", d: "Lightweight aluminum subframe integrates with standard drywall ceilings — no structural changes." },
];

const INTEGRATED_SYSTEMS = [
  { n: "01", t: "Radiant heating + cooling", d: "Hidden ceiling panels distribute warm or cool water evenly, without fans, draughts or visible indoor equipment." },
  { n: "02", t: "Ventilation with heat recovery", d: "Supplies fresh warm or cool air while recovering heat and maintaining comfort with low energy use." },
  { n: "03", t: "Dehumidification", d: "Controls humidity and enables reliable summer radiant cooling. Motorised dampers and humidity sensors support the ventilation strategy." },
  { n: "04", t: "TUDOR state-of-the-art automation", d: "AVD6200 Plus control, EVE6000 extension and temperature/humidity sensing provide remote control, dew-point monitoring and radiant-ceiling-specific management." },
  { n: "05", t: "Up to six system types", d: "The complete controller platform is designed to manage up to six integrated system types for a coordinated top-of-the-line climate solution." },
];

const OFFER_LINES = [
  { label: "Radiant ceiling heating and cooling", eur: 8810.4 },
  { label: "Ventilation with heat recovery and dehumidification", eur: 13161 },
  { label: "TUDOR automation and sensors", eur: 5620 },
  { label: "Indicated total", eur: 27591.4 },
];

function TechPage() {
  const [explode, setExplode] = useState(0.6);

  return (
    <div className="pt-24">
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-4">THE PANEL TECHNOLOGY</div>
          <h1 className="font-display text-5xl leading-[1.0] md:text-7xl heading-gradient max-w-3xl">
            Engineered for performance. Designed for simplicity.
          </h1>
        </div>
      </section>

      <section className="px-6 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative h-[640px] rounded-3xl border border-border bg-gradient-to-br from-surface/60 to-primary/10 overflow-hidden ring-glow">
            <Canvas dpr={[1, 1.6]} camera={{ position: [3, 2, 4], fov: 42 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[3, 5, 2]} intensity={1.2} color="#E6D8C3" />
              <directionalLight position={[-3, 2, -2]} intensity={0.6} color="#1F7A53" />
              <Suspense fallback={null}>
                <Environment preset="studio" />
                <ExplodedPanel explode={explode} rotate={false} />
                <OrbitControls enablePan={false} minDistance={3} maxDistance={8} autoRotate autoRotateSpeed={0.6} />
              </Suspense>
            </Canvas>
            <div className="absolute inset-x-6 bottom-6 rounded-full border border-border bg-background/70 p-3 backdrop-blur">
              <label className="block text-[9px] uppercase tracking-[0.3em] text-foreground/50 mb-1.5 ml-2">Explode</label>
              <input
                type="range" min={0} max={1} step={0.01}
                value={explode}
                onChange={(e) => setExplode(Number(e.target.value))}
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-border accent-[var(--color-accent)]"
              />
            </div>
          </div>

          <div className="space-y-3">
            {LAYERS.map((l) => (
              <div key={l.n} className="rounded-2xl border border-border bg-surface/40 p-5 transition-colors hover:border-accent/50">
                <div className="flex items-baseline gap-3">
                  <div className="font-mono text-xs text-accent">{l.n}</div>
                  <div className="flex-1">
                    <div className="font-display text-lg">{l.t}</div>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/65">{l.d}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-8">
            <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-3">INTEGRATED CLIMATE CONTROL</div>
            <h2 className="font-display text-3xl md:text-5xl heading-gradient">One complete, coordinated system.</h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {INTEGRATED_SYSTEMS.map((item) => (
              <div key={item.n} className="bg-surface p-7">
                <div className="font-mono text-xs text-accent">{item.n}</div>
                <div className="mt-4 font-display text-xl">{item.t}</div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/60">{item.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-accent/30 bg-accent/5 p-6">
            <div>
              <div className="font-display text-xl">Consolidated project offer</div>
              <p className="mt-1 text-sm text-foreground/60">Reference document for the 110.13 m² residential project. Indicative GBP conversions use €1 = £{EUR_TO_GBP.toFixed(2)}; VAT and transport are excluded.</p>
            </div>
            <a href="/panelradiant-consolidated-offer.pdf" download className="inline-flex rounded-full bg-accent px-6 py-3 text-sm font-medium text-background">
              Download PDF
            </a>
          </div>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {OFFER_LINES.map((line) => (
              <div key={line.label} className="rounded-xl border border-border bg-surface/40 p-4">
                <dt className="text-xs leading-relaxed text-foreground/55">{line.label}</dt>
                <dd className="mt-2 font-display text-xl text-accent">{formatPound(line.eur * EUR_TO_GBP)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="h-24" />
    </div>
  );
}
