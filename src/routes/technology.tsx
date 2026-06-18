import { createFileRoute } from "@tanstack/react-router";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense, useState } from "react";
import { ExplodedPanel } from "@/components/three/exploded-panel";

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

      <div className="h-24" />
    </div>
  );
}
