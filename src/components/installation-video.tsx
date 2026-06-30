import { useState, useRef } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export function InstallationVideo() {
  const [playing1, setPlaying1] = useState(false);
  const [playing2, setPlaying2] = useState(false);
  const [muted, setMuted] = useState(true);
  const ref1 = useRef<HTMLVideoElement>(null);
  const ref2 = useRef<HTMLVideoElement>(null);

  function togglePlay(ref: React.RefObject<HTMLVideoElement | null>, setPlaying: (v: boolean) => void, playing: boolean) {
    if (!ref.current) return;
    if (playing) { ref.current.pause(); setPlaying(false); }
    else { ref.current.play(); setPlaying(true); }
  }

  function toggleMute() {
    const next = !muted;
    setMuted(next);
    if (ref1.current) ref1.current.muted = next;
    if (ref2.current) ref2.current.muted = next;
  }

  const videos = [
    { src: "/panelradient-install-1.mp4", label: "Installation — Part 1", desc: "Ceiling framework, panel mounting and pipe connection on a real 100 m² site.", ref: ref1, playing: playing1, setPlaying: setPlaying1 },
    { src: "/panelradient-install-2.mp4", label: "Installation — Part 2", desc: "Pressure testing, plastering with special flexible compound, and commissioning.", ref: ref2, playing: playing2, setPlaying: setPlaying2 },
  ];

  return (
    <section className="px-6 py-20 lg:px-10 border-y border-border bg-surface/20">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-3">REAL INSTALLATION</div>
            <h2 className="font-display text-4xl leading-tight md:text-5xl heading-gradient max-w-2xl">
              See the system being built.
            </h2>
            <p className="mt-4 text-base text-foreground/60 max-w-lg">
              Watch our team install PanelRadient panels in a real home — from day one to commissioning.
            </p>
          </div>
          <button
            onClick={toggleMute}
            className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-surface/60 px-4 py-2 text-xs uppercase tracking-[0.18em] text-foreground/60 hover:text-foreground transition-all backdrop-blur"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            {muted ? "Unmute" : "Mute"}
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {videos.map(({ src, label, desc, ref, playing, setPlaying }) => (
            <div key={src} className="group relative overflow-hidden rounded-2xl border border-border bg-surface/40">
              <video
                ref={ref}
                src={src}
                muted={muted}
                loop
                playsInline
                className="w-full aspect-video object-cover"
                onEnded={() => setPlaying(false)}
              />
              {/* Overlay */}
              <div className={`absolute inset-0 flex items-center justify-center bg-background/50 transition-opacity duration-300 ${playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"}`}>
                <button
                  onClick={() => togglePlay(ref, setPlaying, playing)}
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/60 bg-background/70 text-accent backdrop-blur-sm transition-all hover:bg-accent hover:text-background hover:scale-110"
                >
                  {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 translate-x-0.5" />}
                </button>
              </div>
              <div className="p-5">
                <div className="text-[10px] uppercase tracking-[0.25em] text-accent/70 font-mono mb-1">{label}</div>
                <p className="text-sm text-foreground/60">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Installation timeline strip */}
        <div className="mt-10 rounded-2xl border border-border bg-surface/30 p-6">
          <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 mb-5">100 M² HOME — INSTALLATION TIMELINE</div>
          <div className="flex flex-wrap gap-2">
            {[
              { days: "Day 1–2", label: "Site prep & structural assessment" },
              { days: "Day 3–5", label: "Panel mounting & framework" },
              { days: "Day 6–7", label: "Pipe connection & pressure test" },
              { days: "Day 8–9", label: "Special plaster & paint" },
              { days: "Day 10", label: "Commissioning & handover" },
            ].map((step, i, arr) => (
              <div key={i} className="flex items-center gap-2">
                <div className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-center">
                  <div className="text-[9px] font-mono text-accent/70 mb-0.5">{step.days}</div>
                  <div className="text-xs text-foreground/70 font-medium">{step.label}</div>
                </div>
                {i < arr.length - 1 && <span className="text-accent/30 text-lg">→</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
