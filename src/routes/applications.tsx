import { createFileRoute } from "@tanstack/react-router";
import { Home, Building2, Building, Briefcase, Hospital, GraduationCap, UtensilsCrossed, Factory } from "lucide-react";
import install1 from "@/assets/install-1.mp4.asset.json";
import install2 from "@/assets/install-2.mp4.asset.json";

export const Route = createFileRoute("/applications")({
  head: () => ({
    meta: [
      { title: "Applications — Panel Radiant" },
      { name: "description", content: "Radiant panels for homes, apartments, hotels, offices, hospitals, schools, restaurants and industrial buildings. Watch real eco water radiant panel installations." },
      { property: "og:title", content: "Applications — Panel Radiant" },
      { property: "og:description", content: "One radiant system for every type of building." },
    ],
  }),
  component: AppsPage,
});

const APPS = [
  { Icon: Home, t: "Homes", d: "Whole-house heating and cooling with zero visible equipment. Every wall stays free for design." },
  { Icon: Building2, t: "Apartments", d: "Low-profile ceiling install fits standard floor heights. Zone control per unit." },
  { Icon: Building, t: "Hotels", d: "Silent guest rooms, no rattling fan-coils, perfect sleeping conditions on every floor." },
  { Icon: Briefcase, t: "Offices", d: "Uniform climate across open floors. No directional drafts. Higher occupant productivity." },
  { Icon: Hospital, t: "Hospitals", d: "Hygienic — no forced air, no recirculated dust. Quiet recovery for patients." },
  { Icon: GraduationCap, t: "Schools", d: "Stable temperatures and silent operation. Better learning environments." },
  { Icon: UtensilsCrossed, t: "Restaurants", d: "Comfort dining without overhead vents over tables." },
  { Icon: Factory, t: "Industrial", d: "Large-area radiant heating where warm air rises too quickly with conventional systems." },
];

function AppsPage() {
  return (
    <div className="pt-24">
      <section className="px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-4">BUILT FOR EVERY SPACE</div>
          <h1 className="font-display text-5xl leading-[1.0] md:text-7xl heading-gradient max-w-3xl">
            Endless applications. One quiet system.
          </h1>
        </div>
      </section>

      {/* Live installation footage */}
      <section className="px-6 pb-8 lg:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-3">FROM OUR SITES</div>
              <h2 className="font-display text-3xl md:text-5xl heading-gradient">Eco water radiant panels — installed.</h2>
              <p className="mt-3 max-w-xl text-sm text-foreground/60">Real installations from our crews. A 100 m² home is fully installed in roughly 10 days, including plastering and painting of the panel surface.</p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[install1, install2].map((v, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-border bg-surface/40">
                <video
                  src={v.url}
                  className="aspect-video w-full object-cover"
                  controls
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
                <div className="border-t border-border p-4">
                  <div className="text-[10px] uppercase tracking-[0.25em] text-accent/70 font-mono">INSTALLATION #{String(i + 1).padStart(2, "0")}</div>
                  <div className="mt-1 font-display text-lg">Ceiling panel grid + manifold</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 pt-16 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {APPS.map(({ Icon, t, d }) => (
            <div key={t} className="group bg-surface p-8 transition-colors hover:bg-surface-2">
              <Icon className="h-8 w-8 text-accent transition-transform group-hover:scale-110" />
              <div className="mt-6 font-display text-xl">{t}</div>
              <p className="mt-2 text-sm leading-relaxed text-foreground/60">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
