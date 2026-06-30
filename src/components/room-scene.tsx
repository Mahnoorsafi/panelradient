import { useState, useEffect } from "react";
import { Flame, Snowflake, Thermometer } from "lucide-react";

export function RoomScene() {
  const [mode, setMode] = useState<"warm" | "cool">("warm");
  const [animating, setAnimating] = useState(false);

  function toggle(m: "warm" | "cool") {
    if (m === mode) return;
    setAnimating(true);
    setTimeout(() => { setMode(m); setAnimating(false); }, 300);
  }

  const warm = mode === "warm";
  const panelGlow = warm
    ? "rgba(255, 210, 100, 0.35)"
    : "rgba(100, 210, 255, 0.35)";
  const ceilGlow = warm
    ? "rgba(255, 200, 80, 0.18)"
    : "rgba(80, 200, 255, 0.18)";
  const accentColor = warm ? "#f5c842" : "#42c8f5";
  const accentLabel = warm ? "#d4a800" : "#0090b8";

  return (
    <section className="px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-mono mb-3">INTELLIGENT AMBIANCE</div>
            <h2 className="font-display text-4xl leading-tight md:text-5xl heading-gradient max-w-2xl">
              Your home feels different in every season.
            </h2>
            <p className="mt-4 max-w-lg text-base text-foreground/60">
              When it's cold outside, PanelRadient fills your ceiling with gentle warmth. When it's hot, it draws the heat away — keeping the room fresh and calm.
            </p>
          </div>
          {/* Toggle */}
          <div className="inline-flex rounded-full border border-border bg-surface/60 p-1 backdrop-blur">
            <button
              onClick={() => toggle("warm")}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${warm ? "bg-[#f5c842]/20 text-[#d4a800]" : "text-foreground/50 hover:text-foreground"}`}
            >
              <Flame className="h-4 w-4" /> Winter heating
            </button>
            <button
              onClick={() => toggle("cool")}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${!warm ? "bg-[#42c8f5]/20 text-[#0090b8]" : "text-foreground/50 hover:text-foreground"}`}
            >
              <Snowflake className="h-4 w-4" /> Summer cooling
            </button>
          </div>
        </div>

        {/* Room illustration */}
        <div
          className={`relative overflow-hidden rounded-3xl border transition-all duration-700 ${animating ? "opacity-50 scale-[0.99]" : "opacity-100 scale-100"}`}
          style={{
            borderColor: warm ? "rgba(245,200,66,0.3)" : "rgba(66,200,245,0.3)",
            boxShadow: `0 0 60px -20px ${panelGlow}`,
            background: warm
              ? "linear-gradient(160deg, #1a1200 0%, #0a0d05 40%, #111 100%)"
              : "linear-gradient(160deg, #001a22 0%, #050f14 40%, #080d10 100%)",
          }}
        >
          <svg
            viewBox="0 0 1000 560"
            className="w-full"
            style={{ display: "block" }}
            aria-hidden="true"
          >
            {/* Ceiling glow from panels */}
            <defs>
              <radialGradient id="ceilGlowWarm" cx="50%" cy="0%" r="60%">
                <stop offset="0%" stopColor="#f5c842" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#f5c842" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="ceilGlowCool" cx="50%" cy="0%" r="60%">
                <stop offset="0%" stopColor="#42c8f5" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#42c8f5" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="lampGlowWarm" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffe680" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#ffe680" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="lampGlowCool" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#80e8ff" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#80e8ff" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="tvGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#a0c8ff" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#a0c8ff" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={warm ? "#2a1800" : "#001820"} />
                <stop offset="100%" stopColor={warm ? "#1a1000" : "#00111a"} />
              </linearGradient>
              <filter id="blur4">
                <feGaussianBlur stdDeviation="4" />
              </filter>
              <filter id="blur8">
                <feGaussianBlur stdDeviation="8" />
              </filter>
              <filter id="blur2">
                <feGaussianBlur stdDeviation="2" />
              </filter>
            </defs>

            {/* Back wall */}
            <rect x="80" y="40" width="840" height="420" rx="4" fill={warm ? "#1c1408" : "#081218"} />

            {/* Ceiling panel glow */}
            <rect x="80" y="40" width="840" height="420" fill={`url(#ceilGlow${warm ? "Warm" : "Cool"})`} />

            {/* Radiant panels in ceiling */}
            {[130, 260, 390, 520, 650, 780].map((x, i) => (
              <g key={i}>
                <rect x={x} y={42} width={100} height={8} rx={2} fill={warm ? "#3a2800" : "#003040"} />
                <rect x={x} y={42} width={100} height={8} rx={2} fill={warm ? "#f5c842" : "#42c8f5"} opacity={0.55} filter="url(#blur2)" />
                {/* Panel glow downward */}
                <ellipse cx={x + 50} cy={55} rx={55} ry={30} fill={warm ? "#f5c84220" : "#42c8f520"} filter="url(#blur8)" />
              </g>
            ))}

            {/* Floor */}
            <rect x="80" y="460" width="840" height="60" fill="url(#floorGrad)" />
            {/* Floor reflection */}
            <rect x="80" y="460" width="840" height="4" fill={warm ? "#f5c84210" : "#42c8f510"} />

            {/* Left wall */}
            <rect x="80" y="40" width="60" height="420" fill={warm ? "#160f04" : "#05111a"} opacity={0.7} />
            {/* Right wall */}
            <rect x="860" y="40" width="60" height="420" fill={warm ? "#160f04" : "#05111a"} opacity={0.7} />

            {/* Sofa */}
            <rect x="180" y="350" width="340" height="100" rx="18" fill={warm ? "#2c1e10" : "#0d1f2a"} />
            <rect x="180" y="310" width="340" height="50" rx="12" fill={warm ? "#3a2818" : "#122030"} />
            <rect x="180" y="310" width="30" height="140" rx="8" fill={warm ? "#3a2818" : "#122030"} />
            <rect x="490" y="310" width="30" height="140" rx="8" fill={warm ? "#3a2818" : "#122030"} />
            {/* Sofa cushions */}
            <rect x="220" y="320" width="130" height="40" rx="8" fill={warm ? "#4a3420" : "#1a2e3e"} />
            <rect x="370" y="320" width="130" height="40" rx="8" fill={warm ? "#4a3420" : "#1a2e3e"} />
            {/* Sofa leg */}
            <rect x="200" y="440" width="16" height="20" rx="4" fill={warm ? "#1c1206" : "#08181f"} />
            <rect x="485" y="440" width="16" height="20" rx="4" fill={warm ? "#1c1206" : "#08181f"} />

            {/* Person sitting on sofa */}
            {/* Body */}
            <rect x="360" y="325" width="55" height="75" rx="12" fill={warm ? "#5a3a22" : "#1e3545"} />
            {/* Head */}
            <ellipse cx="387" cy="308" rx="24" ry="26" fill={warm ? "#c8956a" : "#c8956a"} />
            {/* Hair */}
            <ellipse cx="387" cy="288" rx="24" ry="14" fill={warm ? "#3a2010" : "#2a3a45"} />
            {/* Cup of tea in hand */}
            <rect x="408" y="375" width="18" height="20" rx="4" fill={warm ? "#c8a060" : "#60b8c8"} />
            <rect x="426" y="378" width="8" height="8" rx="4" fill="none" stroke={warm ? "#c8a060" : "#60b8c8"} strokeWidth="2" />
            {/* Steam from cup */}
            <path d="M413,370 Q415,360 412,352" stroke={warm ? "#fff8e040" : "#e0f8ff40"} strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M419,368 Q421,358 418,350" stroke={warm ? "#fff8e040" : "#e0f8ff40"} strokeWidth="2" fill="none" strokeLinecap="round" />

            {/* Feet/legs on sofa ottoman */}
            <rect x="350" y="390" width="80" height="20" rx="8" fill={warm ? "#4a2e18" : "#18303d"} />
            <rect x="340" y="395" width="30" height="22" rx="8" fill={warm ? "#c8956a" : "#c8956a"} />
            <rect x="400" y="395" width="30" height="22" rx="8" fill={warm ? "#c8956a" : "#c8956a"} />

            {/* Coffee table */}
            <rect x="250" y="430" width="140" height="12" rx="4" fill={warm ? "#2a1e0e" : "#0e1e26"} />
            <rect x="260" y="442" width="8" height="18" rx="2" fill={warm ? "#2a1e0e" : "#0e1e26"} />
            <rect x="372" y="442" width="8" height="18" rx="2" fill={warm ? "#2a1e0e" : "#0e1e26"} />

            {/* TV on wall */}
            <rect x="620" y="120" width="260" height="160" rx="8" fill="#0a0a0f" />
            {/* TV screen content */}
            <rect x="628" y="128" width="244" height="144" rx="4" fill={warm ? "#1a2040" : "#102030"} />
            {/* TV screen glow */}
            <rect x="628" y="128" width="244" height="144" rx="4" fill="url(#tvGlow)" opacity="0.6" />
            {/* TV show — abstract shapes suggesting a landscape */}
            <rect x="628" y="220" width="244" height="52" rx="0" fill={warm ? "#0d1a10" : "#061018"} />
            <ellipse cx="750" cy="200" rx="40" ry="35" fill={warm ? "#304060" : "#203040"} opacity="0.8" />
            <ellipse cx="800" cy="210" rx="25" ry="22" fill={warm ? "#243050" : "#182838"} opacity="0.6" />
            {/* TV stand */}
            <rect x="730" y="280" width="90" height="8" rx="2" fill={warm ? "#1a1208" : "#081018"} />
            <rect x="766" y="288" width="18" height="20" rx="3" fill={warm ? "#1a1208" : "#081018"} />

            {/* Floor lamp */}
            <rect x="575" y="180" width="6" height="270" rx="3" fill={warm ? "#2a2010" : "#101820"} />
            <ellipse cx="578" cy="178" rx="35" ry="18" fill={warm ? "#3a2c10" : "#102030"} />
            {/* Lamp glow */}
            <ellipse cx="578" cy="200" rx="60" ry="50" fill={`url(#lampGlow${warm ? "Warm" : "Cool"})`} filter="url(#blur8)" />
            {/* Lamp bulb */}
            <circle cx="578" cy="178" r="8" fill={warm ? "#ffe680" : "#80e8ff"} opacity={0.9} />

            {/* Side table */}
            <rect x="540" y="390" width="60" height="8" rx="3" fill={warm ? "#2a1e0e" : "#0e1e26"} />
            <rect x="550" y="398" width="40" height="62" rx="4" fill={warm ? "#221808" : "#081018"} />

            {/* Small plant on side table — adds life */}
            <rect x="563" y="374" width="10" height="18" rx="2" fill={warm ? "#1c2808" : "#0c1810"} />
            <ellipse cx="568" cy="370" rx="16" ry="12" fill={warm ? "#2a5010" : "#106030"} opacity="0.9" />
            <ellipse cx="560" cy="364" rx="10" ry="8" fill={warm ? "#306018" : "#187040"} opacity="0.7" />
            <ellipse cx="576" cy="362" rx="10" ry="8" fill={warm ? "#389020" : "#208048"} opacity="0.7" />

            {/* Window on left wall */}
            <rect x="100" y="100" width="120" height="160" rx="6" fill={warm ? "#0a1e0a" : "#0a1422"} />
            <rect x="104" y="104" width="112" height="152" rx="4" fill={warm ? "#0e1e10" : "#0e1828"} />
            {/* Window cross */}
            <rect x="100" y="175" width="120" height="4" rx="1" fill={warm ? "#1c1408" : "#081218"} />
            <rect x="159" y="100" width="4" height="160" rx="1" fill={warm ? "#1c1408" : "#081218"} />
            {/* Outside view */}
            <rect x="104" y="104" width="112" height="71" rx="0" fill={warm ? "#0a1204" : "#06141e"} />
            {/* Outside scenery */}
            <ellipse cx="130" cy="145" rx="22" ry="28" fill={warm ? "#12380a" : "#0a2830"} opacity="0.8" />
            <ellipse cx="175" cy="150" rx="16" ry="22" fill={warm ? "#183c10" : "#0e2c36"} opacity="0.6" />
            {/* Ground snow / grass */}
            <rect x="104" y="170" width="112" height="5" rx="0" fill={warm ? "#e8e8e8" : "#c8f0c8"} opacity={warm ? 0.5 : 0.3} />
            {/* Season indicator text on window */}
            <text x="160" y="224" textAnchor="middle" fontSize="9" fill={warm ? "#c8b040" : "#40b8c8"} fontFamily="monospace" opacity="0.7">
              {warm ? "−3°C outside" : "+32°C outside"}
            </text>

            {/* Panel temperature label */}
            <text x="500" y="35" textAnchor="middle" fontSize="9" fill={warm ? "#d4a800" : "#0090b8"} fontFamily="monospace" opacity="0.8">
              {warm ? "CEILING PANELS: 32°C — RADIANT HEATING" : "CEILING PANELS: 16°C — RADIANT COOLING"}
            </text>

            {/* Ambient light fill */}
            <rect x="80" y="40" width="840" height="420" fill={warm ? "rgba(245,180,50,0.04)" : "rgba(50,180,245,0.04)"} />

            {/* Room temperature badge */}
            <rect x="820" y="440" width="120" height="42" rx="10" fill={warm ? "#f5c84218" : "#42c8f518"} stroke={warm ? "#f5c84240" : "#42c8f540"} strokeWidth="1" />
            <text x="835" y="456" fontSize="8" fill={warm ? "#d4a800" : "#0090b8"} fontFamily="monospace" opacity="0.8">ROOM TEMP</text>
            <text x="835" y="474" fontSize="14" fontWeight="bold" fill={warm ? "#f5c842" : "#42c8f5"} fontFamily="monospace">{warm ? "21.5°C" : "24.0°C"}</text>
          </svg>

          {/* Mode label overlay */}
          <div className="absolute bottom-4 left-6 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full animate-pulse" style={{ background: accentColor }} />
            <span className="text-xs font-mono uppercase tracking-[0.2em]" style={{ color: accentLabel }}>
              {warm ? "Radiant Heating Active · 0 dB · 0 m/s airflow" : "Radiant Cooling Active · 0 dB · 0 m/s airflow"}
            </span>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { label: "Panel temperature", value: warm ? "32°C" : "16°C", note: warm ? "Gentle radiant heat" : "Silent absorption" },
            { label: "Room temperature", value: warm ? "21.5°C" : "24.0°C", note: "Uniform across room" },
            { label: "Noise level", value: "0 dB", note: "No fans, no compressors" },
            { label: "Air movement", value: "0 m/s", note: "No dust circulation" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-surface/40 p-4">
              <div className="text-[9px] uppercase tracking-[0.3em] text-foreground/40 mb-1">{s.label}</div>
              <div className="font-display text-2xl tabular-nums" style={{ color: accentColor }}>{s.value}</div>
              <div className="text-[10px] text-foreground/50 mt-0.5">{s.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
