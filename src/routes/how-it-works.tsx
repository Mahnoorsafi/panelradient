import { createFileRoute } from "@tanstack/react-router";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense, useState } from "react";
import { Building } from "@/components/three/building";
import { ParticleFlow } from "@/components/three/particle-flow";
import { Snowflake, Flame } from "lucide-react";
import { InstallationVideo } from "@/components/installation-video";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — PanelRadient" },
      { name: "description", content: "Warm water circulates through hidden ceiling panels. Heat radiates evenly into furniture, floors and people. Reverse the flow in summer for silent cooling." },
      { property: "og:title", content: "How It Works — PanelRadient" },
      { property: "og:description", content: "Hidden radiant ceiling panels. Heat and cool with the same system." },
    ],
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  const [season, setSeason] = useState<"winter" | "summer">("winter");

  return (
    <div className="pt-24">
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-4">HOW IT WORKS</div>
          <h1 className="font-display text-5xl leading-[1.0] md:text-7xl heading-gradient max-w-3xl">
            One system. Every season. Hidden in your architecture.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-foreground/70">
            Warm water flows through panels embedded in your ceiling or walls. In summer, the same panels absorb room heat. No fans. No ducts. No noise.
          </p>
        </div>
      </section>

      <section className="px-6 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative h-[600px] rounded-3xl border border-border bg-surface/40 overflow-hidden ring-glow">
            <Canvas dpr={[1, 1.6]} camera={{ position: [5, 2.5, 5], fov: 40 }}>
              <fog attach="fog" args={["#0E2A1D", 8, 20]} />
              <ambientLight intensity={0.3} />
              <directionalLight position={[5, 8, 4]} intensity={0.7} color={season === "winter" ? "#E6B470" : "#7CC6E6"} />
              <Suspense fallback={null}>
                <Environment preset="night" />
                <Building xray={0.6} />
                <group position={[0, 1, 0]}>
                  <ParticleFlow
                    count={350}
                    color={season === "winter" ? "#E6B470" : "#7CC6E6"}
                    speed={season === "winter" ? 0.5 : -0.4}
                    bounds={[2.5, 1.5, 1.5]}
                  />
                </group>
                <OrbitControls enablePan={false} minDistance={4} maxDistance={10} autoRotate autoRotateSpeed={0.4} />
              </Suspense>
            </Canvas>
            <div className="absolute left-4 top-4 inline-flex rounded-full border border-border bg-background/70 p-1 backdrop-blur">
              <button
                onClick={() => setSeason("winter")}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] ${season === "winter" ? "bg-[var(--color-winter)]/20 text-[var(--color-winter)]" : "text-foreground/60"}`}
              >
                <Flame className="h-3 w-3" /> Winter
              </button>
              <button
                onClick={() => setSeason("summer")}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] ${season === "summer" ? "bg-[var(--color-summer)]/20 text-[var(--color-summer)]" : "text-foreground/60"}`}
              >
                <Snowflake className="h-3 w-3" /> Summer
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { n: "01", t: "Water circulates", d: "Low-temperature water (28–35 °C in winter, 16–18 °C in summer) circulates through pipes embedded in the panel." },
              { n: "02", t: "Heat radiates evenly", d: "The panel surface gently radiates into furniture, walls and people — without moving any air." },
              { n: "03", t: "Surfaces absorb in summer", d: "Reverse the flow and the same panels absorb room heat. Cool surfaces. Quiet air." },
              { n: "04", t: "Comfortable, uniform climate", d: "No hot or cold spots. No drafts. No dust kicked up by ducts." },
            ].map((step) => (
              <div key={step.n} className="rounded-2xl border border-border bg-surface/40 p-6 transition-colors hover:border-accent/40">
                <div className="flex items-baseline gap-4">
                  <div className="font-mono text-xs text-accent">{step.n}</div>
                  <div className="flex-1">
                    <div className="font-display text-xl">{step.t}</div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/65">{step.d}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real installation footage */}
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-10 max-w-2xl">
            <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-3">REAL INSTALLATION</div>
            <h2 className="font-display text-4xl heading-gradient">Watch it go in</h2>
            <p className="mt-4 text-base text-foreground/60">
              A complete 100 m² home installation takes approximately 10 days from first panel to final pressure test. See the process.
            </p>
          </div>
          <InstallationVideo />
        </div>
      </section>

      <div className="h-24" />
    </div>
  );
}
