import { MongoClient, Db, ObjectId } from "mongodb";

export { ObjectId };

const uri = process.env.MONGODB_URI;
if (!uri && typeof process !== "undefined" && process.env.NODE_ENV !== "test") {
  console.warn("[MongoDB] MONGODB_URI not set — using in-memory fallback");
}

let client: MongoClient | null = null;
let db: Db | null = null;

export async function getDb(): Promise<Db> {
  if (db) return db;
  if (!uri) throw new Error("MONGODB_URI environment variable is not set");

  client = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  });
  await client.connect();
  db = client.db("panelradient");

  // Create indexes on first connection
  try {
    await db.collection("blog_posts").createIndex({ slug: 1 }, { unique: true });
    await db.collection("blog_posts").createIndex({ publishedAt: -1 });
    await db.collection("comments").createIndex({ postId: 1, approved: 1 });
    await db.collection("contacts").createIndex({ createdAt: -1 });
    await db.collection("projects").createIndex({ createdAt: -1 });
  } catch {
    // indexes may already exist
  }

  return db;
}

// Seed default data if collections are empty
export async function seedIfEmpty(): Promise<void> {
  const database = await getDb();

  const postCount = await database.collection("blog_posts").countDocuments();
  if (postCount === 0) {
    await database.collection("blog_posts").insertMany([
      {
        slug: "uk-bans-air-conditioning",
        title: "UK Moves to Ban Traditional Air Conditioning — What This Means for Your Home",
        excerpt: "As the UK government pushes to eliminate high-emission cooling systems amid record heatwaves, water-based radiant panels emerge as the only viable silent alternative.",
        body: `## The News That Changes Everything\n\nThe UK is taking serious legislative steps to phase out traditional air conditioning units — devices that pump carbon dioxide and heat directly outside, contributing massively to urban heat islands and climate feedback loops. With summer temperatures in Britain hitting 40°C+ in recent years, the demand for cooling has exploded — but so has the backlash against energy-hungry, polluting AC units.\n\nUnder proposed regulations aligned with the UK's net-zero 2050 commitment, new buildings are being restricted from installing traditional refrigerant-based air conditioning, and older systems face retrofit deadlines.\n\n## Why This Is Good News for You\n\nThis is where **PanelRadient** becomes not just an elegant choice — but the smart one.\n\nOur system is installed **invisibly in the ceiling**, using water as the heat transfer medium instead of refrigerant gas. The water circulates at low temperatures (16–18°C in summer, 28–35°C in winter), absorbing or emitting heat silently and efficiently.\n\n### The difference is profound:\n\n| Feature | Traditional AC | PanelRadient Water Panels |\n|---|---|---|\n| Refrigerant gas | Yes (CO₂ equivalent) | **No** — uses water |\n| Noise level | 40–60 dB | **0 dB** |\n| Air movement | Yes (dust, allergens) | **None** |\n| Energy use | High | **35% less** |\n| Installation | Wall units, ducts | **Hidden in ceiling** |\n| UK regulation risk | **High** | Zero |\n\n## Our System: Even More Efficient\n\nBecause we use **water, not electricity alone**, the energy required to move the same amount of thermal energy is dramatically lower. The specific heat capacity of water means you can transfer large amounts of thermal energy with very small temperature differences — no aggressive compressor work needed.\n\n> "The future of climate control is radiant, silent, and invisible. Air conditioning as we know it is a relic." — PanelRadient Engineering Team\n\n## What You Should Do Now\n\nIf you're planning a new build or renovation in the UK or EU, the window to install compliant systems is now. PanelRadient is available across Europe, with installation in Romania, UK, and expanding further.\n\n**Contact us today for a free project assessment.** We'll calculate the panel count, energy savings, and full installation cost for your property — usually within 24 hours.`,
        author: "PanelRadient Editorial",
        category: "Industry News",
        publishedAt: "2026-06-15",
        featured: true,
        createdAt: new Date(),
      },
      {
        slug: "eco-water-radiant-installation-guide",
        title: "Eco Water Radiant Panels: How Installation Works for a 100 m² Home",
        excerpt: "From first day on site to final commissioning — a transparent look at what it takes to install PanelRadient panels in a standard home, including timeline and what to expect.",
        body: `## How Long Does Installation Take?\n\nFor a **100 m² home**, our installation team completes the full system in approximately **10 days**. Here's how those days break down:\n\n### Day 1–2: Preparation & Structural Assessment\nOur engineers inspect the ceiling height, existing structure, and room layout. We mark panel zones, plan the pipe runs, and prepare the manifold position.\n\n### Day 3–5: Ceiling Framework & Panel Mounting\nLightweight aluminum subframes are attached to the existing ceiling joists. PanelRadient panels are slotted in — no heavy drilling, no structural changes required.\n\n### Day 6–7: Pipe Connection & Pressure Testing\nPE-Xa pipes with oxygen barrier are connected via quick-connect manifolds. The entire water circuit is pressure-tested at 6 bar for 24 hours.\n\n### Day 8–9: Plastering & Special Finishing\nThis is critical: PanelRadient panels require a **special flexible plaster** that accommodates micro-thermal expansion. We apply it in two coats with a fiber mesh layer. Standard gypsum plaster would crack over time — ours won't.\n\n**We handle plastering and painting ourselves** to guarantee long-term quality. We charge a fixed price per m² for this service.\n\n### Day 10: Commissioning & Handover\nThe heat pump or boiler is connected to the manifold, the smart thermostat is installed, and the system is balanced.\n\n## What Does It Cost?\n\nPricing is based on:\n- **Panel area** (m²)\n- **Number of zones/rooms**\n- **Plastering & painting** (fixed per m²)\n- **Optional: solar panel tie-in**\n\nTo get your precise quote, send us your **house plans**. We'll calculate everything and return a full itemized proposal within 24 hours.`,
        author: "Installation Team",
        category: "How It Works",
        publishedAt: "2026-06-20",
        featured: true,
        createdAt: new Date(),
      },
      {
        slug: "radiant-vs-air-conditioning-comparison",
        title: "Radiant Ceiling Panels vs. Air Conditioning: A Complete Comparison",
        excerpt: "We compare both systems on comfort, energy, noise, air quality, installation, and regulation compliance.",
        body: `## The Core Difference\n\nAir conditioning moves air. Radiant panels move heat — directly, without disturbing the air in the room.\n\n### Comfort\nAC creates temperature gradients: your head is in warm air, your feet are cold. Drafts carry dust and allergens.\n\nRadiant panels heat and cool **every surface in the room equally**.\n\n### Energy\nRadiant water panels operate at much smaller temperature differences with water — which carries heat 3,500 times more efficiently than air.\n\n**Result: 30–40% less energy per degree of comfort.**\n\n### Noise\nAC compressors are rated at 40–65 dB. PanelRadient: **0 dB**.\n\n### Summary Table\n\n| Factor | Traditional AC | PanelRadient |\n|---|---|---|\n| Comfort uniformity | Poor | Excellent |\n| Noise | 40–65 dB | 0 dB |\n| Energy efficiency | Baseline | 30–40% better |\n| Air quality impact | Negative | Neutral / positive |\n| Regulation risk | High | None |\n| Lifespan | 10–15 years | 30+ years |`,
        author: "Engineering Team",
        category: "Technology",
        publishedAt: "2026-06-25",
        featured: false,
        createdAt: new Date(),
      },
    ]);
  }

  const SEEDED_PROJECTS = [
    { title: "Modern Villa", location: "Cluj-Napoca, RO", area: "290 m²", panels: 96, savings: "37%", description: "Complete radiant ceiling installation across 3 floors. 10-day install.", imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80" },
    { title: "Business Center", location: "Bucharest, RO", area: "4,200 m²", panels: 1320, savings: "32%", description: "Open-plan offices with zoned radiant panels and smart thermostat integration.", imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80" },
    { title: "Hotel Complex", location: "Brașov, RO", area: "8,600 m²", panels: 2740, savings: "35%", description: "Luxury hotel: 120 rooms, lobby, spa — all climate-controlled with radiant ceilings.", imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&auto=format&fit=crop&q=80" },
    { title: "Private Hospital", location: "Timișoara, RO", area: "6,100 m²", panels: 1980, savings: "29%", description: "Medical-grade installation meeting hygiene and EMI standards. Zero forced-air circulation.", imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80" },
    { title: "Cliffside Residence", location: "Sinaia, RO", area: "420 m²", panels: 140, savings: "41%", description: "Mountain home with long winter season — radiant panels deliver the highest savings here.", imageUrl: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&auto=format&fit=crop&q=80" },
    { title: "Coworking Loft", location: "Oradea, RO", area: "1,100 m²", panels: 360, savings: "34%", description: "Converted industrial space. Panels hidden behind new drywall ceiling, zero equipment visible.", imageUrl: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&auto=format&fit=crop&q=80" },
  ];

  const projectCount = await database.collection("projects").countDocuments();
  if (projectCount === 0) {
    await database.collection("projects").insertMany(
      SEEDED_PROJECTS.map(p => ({ ...p, createdAt: new Date() }))
    );
  } else {
    // Back-fill imageUrl on any seeded project that doesn't have one yet
    for (const p of SEEDED_PROJECTS) {
      await database.collection("projects").updateOne(
        { title: p.title, imageUrl: { $exists: false } },
        { $set: { imageUrl: p.imageUrl } }
      );
    }
  }
}
