// LocalStorage-backed data store for projects, blog posts, comments
export interface Project {
  id: string;
  title: string;
  location: string;
  area: string;
  panels: number;
  savings: string;
  description: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  author: string;
  category: string;
  publishedAt: string;
  featured: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  name: string;
  email: string;
  text: string;
  approved: boolean;
  createdAt: string;
}

const DEFAULTS = {
  projects: [
    { id: "1", title: "Modern Villa", location: "Cluj-Napoca, RO", area: "290 m²", panels: 96, savings: "37%", description: "Complete radiant ceiling installation across 3 floors. 10-day install.", createdAt: "2025-03-10" },
    { id: "2", title: "Business Center", location: "Bucharest, RO", area: "4,200 m²", panels: 1320, savings: "32%", description: "Open-plan offices with zoned radiant panels and smart thermostat integration.", createdAt: "2025-05-22" },
    { id: "3", title: "Hotel Complex", location: "Brașov, RO", area: "8,600 m²", panels: 2740, savings: "35%", description: "Luxury hotel: 120 rooms, lobby, spa. Guest feedback: \"room is always perfectly comfortable.\"", createdAt: "2025-07-15" },
    { id: "4", title: "Private Hospital", location: "Timișoara, RO", area: "6,100 m²", panels: 1980, savings: "29%", description: "Medical-grade installation meeting hygiene and EMI standards. Silent operation critical.", createdAt: "2025-09-01" },
    { id: "5", title: "Cliffside Residence", location: "Sinaia, RO", area: "420 m²", panels: 140, savings: "41%", description: "Mountain home. Winter heating season is long — savings particularly high vs. gas.", createdAt: "2025-11-18" },
    { id: "6", title: "Coworking Loft", location: "Oradea, RO", area: "1,100 m²", panels: 360, savings: "34%", description: "Converted industrial space. Panels hidden behind new drywall ceiling — invisible result.", createdAt: "2026-01-05" },
  ] as Project[],

  posts: [
    {
      id: "1",
      slug: "uk-bans-air-conditioning",
      title: "UK Moves to Ban Traditional Air Conditioning — What This Means for Your Home",
      excerpt: "As the UK government pushes to eliminate high-emission cooling systems amid record heatwaves, water-based radiant panels emerge as the only viable silent alternative.",
      body: `## The News That Changes Everything

The UK is taking serious legislative steps to phase out traditional air conditioning units — devices that pump carbon dioxide and heat directly outside, contributing massively to urban heat islands and climate feedback loops. With summer temperatures in Britain hitting 40°C+ in recent years, the demand for cooling has exploded — but so has the backlash against energy-hungry, polluting AC units.

Under proposed regulations aligned with the UK's net-zero 2050 commitment, new buildings are being restricted from installing traditional refrigerant-based air conditioning, and older systems face retrofit deadlines.

## Why This Is Good News for You

This is where **PanelRadient** becomes not just an elegant choice — but the smart one.

Our system is installed **invisibly in the ceiling**, using water as the heat transfer medium instead of refrigerant gas. The water circulates at low temperatures (16–18°C in summer, 28–35°C in winter), absorbing or emitting heat silently and efficiently.

### The difference is profound:

| Feature | Traditional AC | PanelRadient Water Panels |
|---|---|---|
| Refrigerant gas | Yes (CO₂ equivalent) | **No** — uses water |
| Noise level | 40–60 dB | **0 dB** |
| Air movement | Yes (dust, allergens) | **None** |
| Energy use | High | **35% less** |
| Installation | Wall units, ducts | **Hidden in ceiling** |
| UK regulation risk | **High** | Zero |

## Our System: Even More Efficient

Because we use **water, not electricity alone**, the energy required to move the same amount of thermal energy is dramatically lower. The specific heat capacity of water means you can transfer large amounts of thermal energy with very small temperature differences — no aggressive compressor work needed.

> "The future of climate control is radiant, silent, and invisible. Air conditioning as we know it is a relic." — PanelRadient Engineering Team

## What You Should Do Now

If you're planning a new build or renovation in the UK or EU, the window to install compliant systems is now. PanelRadient is available across Europe, with installation in Romania, UK, and expanding further.

**Contact us today for a free project assessment.** We'll calculate the panel count, energy savings, and full installation cost for your property — usually within 24 hours.`,
      author: "PanelRadient Editorial",
      category: "Industry News",
      publishedAt: "2026-06-15",
      featured: true,
    },
    {
      id: "2",
      slug: "eco-water-radiant-installation-guide",
      title: "Eco Water Radiant Panels: How Installation Works for a 100 m² Home",
      excerpt: "From first day on site to final commissioning — a transparent look at what it takes to install PanelRadient panels in a standard home, including timeline and what to expect.",
      body: `## How Long Does Installation Take?

For a **100 m² home**, our installation team completes the full system in approximately **10 days**. Here's how those days break down:

### Day 1–2: Preparation & Structural Assessment
Our engineers inspect the ceiling height, existing structure, and room layout. We mark panel zones, plan the pipe runs, and prepare the manifold position.

### Day 3–5: Ceiling Framework & Panel Mounting
Lightweight aluminum subframes are attached to the existing ceiling joists. PanelRadient panels are slotted in — no heavy drilling, no structural changes required.

### Day 6–7: Pipe Connection & Pressure Testing
PE-Xa pipes with oxygen barrier are connected via quick-connect manifolds. The entire water circuit is pressure-tested at 6 bar for 24 hours to ensure zero leaks before closing.

### Day 8–9: Plastering & Special Finishing
This is critical: PanelRadient panels require a **special flexible plaster** that accommodates micro-thermal expansion. We apply it in two coats with a fiber mesh layer. Standard gypsum plaster would crack over time — ours won't.

**We handle plastering and painting ourselves** to guarantee long-term quality. We charge a fixed price per m² for this service, ensuring no unpleasant surprises.

### Day 10: Commissioning & Handover
The heat pump or boiler is connected to the manifold, the smart thermostat is installed, and the system is balanced. We demonstrate the app and provide a full system manual.

## What Does It Cost?

Pricing is based on:
- **Panel area** (m²)
- **Number of zones/rooms**
- **Plastering & painting** (fixed per m²)
- **Optional: solar panel tie-in** (we partner with certified solar installers)

To get your precise quote, send us your **house plans**. We'll calculate everything and return a full itemized proposal within 24 hours.

*We are currently finalizing our Romania and UK pricing list. Contact us to be the first to receive it.*`,
      author: "Installation Team",
      category: "How It Works",
      publishedAt: "2026-06-20",
      featured: true,
    },
    {
      id: "3",
      slug: "radiant-vs-air-conditioning-comparison",
      title: "Radiant Ceiling Panels vs. Air Conditioning: A Complete Comparison",
      excerpt: "We compare both systems on comfort, energy, noise, air quality, installation, and regulation compliance — and explain why the market is shifting.",
      body: `## The Core Difference

Air conditioning moves air. Radiant panels move heat — directly, without disturbing the air in the room.

This distinction explains almost every advantage radiant systems have:

### Comfort
AC creates temperature gradients: your head is in warm air, your feet are cold. Drafts carry dust and allergens. The noise is constant.

Radiant panels heat and cool **every surface in the room equally**. Floor, walls, furniture — everything is at a comfortable temperature. The air is still and clean.

### Energy
Traditional AC systems must cool air to a very low temperature, then mix it with room air to achieve comfort. This is thermodynamically inefficient.

Radiant water panels operate at much smaller temperature differences (just 7–10°C from room temperature) with a medium — water — that carries heat 3,500 times more efficiently than air.

**Result: 30–40% less energy per degree of comfort.**

### Noise
AC compressors are rated at 40–65 dB. Even "quiet" inverter units make noise.

PanelRadient: **0 dB**. The water moves silently. There is no compressor in the room.

### Air Quality
Forced-air systems circulate dust, mold spores, and allergens. Air quality degrades rapidly in sealed rooms.

Radiant panels don't move air. Dust settles. Air quality improves.

### Regulation & Future-Proofing
The EU F-Gas regulation and UK net-zero targets are phasing out refrigerant-based systems. Radiant water systems have **no regulated refrigerants** and **no emission compliance risk**.

### Summary Table

| Factor | Traditional AC | PanelRadient |
|---|---|---|
| Comfort uniformity | Poor | Excellent |
| Noise | 40–65 dB | 0 dB |
| Energy efficiency | Baseline | 30–40% better |
| Air quality impact | Negative | Neutral / positive |
| Regulation risk | High | None |
| Visible hardware | Yes (units, ducts) | None |
| Lifespan | 10–15 years | 30+ years |`,
      author: "Engineering Team",
      category: "Technology",
      publishedAt: "2026-06-25",
      featured: false,
    },
    {
      id: "4",
      slug: "pricing-solar-integration",
      title: "Solar Panels + PanelRadient: The Zero-Cost Comfort System",
      excerpt: "When you combine PanelRadient's 35% energy savings with a solar array, many homes reach near-zero heating and cooling costs. Here's how.",
      body: `## The Perfect Pairing

PanelRadient operates at low electrical demand — primarily a circulation pump and smart controls. The heavy energy work is done by the heat pump, which runs at a COP of 4–5 (1 kW electricity produces 4–5 kW of heat).

A modest 5 kWp solar array can cover a significant portion of this demand, especially in spring, summer and autumn.

## Our Solar Partnership Program

We work with **certified solar panel installers** across Romania and the UK. When you order PanelRadient for your home, you can optionally include:

- Solar panel installation quote
- Battery storage sizing
- Net metering/export advice
- Combined commissioning

## The Math for a 100 m² Home

| Item | Annual Cost (without solar) | Annual Cost (with solar) |
|---|---|---|
| Heating & cooling | ~£688 | ~£172 |
| System amortization | £155/year | £155/year |
| **Total** | **~£843/year** | **~£327/year** |

*Illustrative conversions at €1 = £0.86, based on Romanian energy prices and average Central European climate. UK figures vary.*

## What We Need from You

To calculate your exact system:
1. Send us your **house plans** (floor plan + ceiling height)
2. Tell us your preferred modes (heating only / cooling only / both)
3. Indicate if you want solar integration included

We return a **full itemized quote within 24 hours**, including panel count, zone plan, plastering, painting, and optional solar sizing.`,
      author: "Sales & Engineering",
      category: "Pricing & Solar",
      publishedAt: "2026-06-28",
      featured: false,
    },
  ] as BlogPost[],

  comments: [] as Comment[],
};

function load<T>(key: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(`pr_${key}`);
    if (!raw) return fallback;
    return JSON.parse(raw) as T[];
  } catch {
    return fallback;
  }
}

function save<T>(key: string, data: T[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(`pr_${key}`, JSON.stringify(data));
}

export const dataStore = {
  getProjects: () => load<Project>("projects", DEFAULTS.projects),
  saveProjects: (data: Project[]) => save("projects", data),

  getPosts: () => load<BlogPost>("posts", DEFAULTS.posts),
  savePosts: (data: BlogPost[]) => save("posts", data),

  getComments: () => load<Comment>("comments", DEFAULTS.comments),
  saveComments: (data: Comment[]) => save("comments", data),

  checkAdmin: (password: string) => password === "PanelRadient2026!",
};
