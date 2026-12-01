export type BuildingType = "house" | "apartment" | "office" | "hotel" | "hospital" | "school";
export type Insulation = "low" | "medium" | "high" | "passive";
export type Climate = "mild" | "moderate" | "cold" | "alpine";
export type Mode = "heat" | "cool" | "both";

export interface ConfigInput {
  buildingType: BuildingType;
  area: number; // m²
  ceiling: number; // m
  rooms: number;
  insulation: Insulation;
  climate: Climate;
  mode: Mode;
}

export interface ConfigResult {
  panels: number;
  peakLoadKw: number;
  yearlySavingsEur: number;
  costEur: number;
  yearlySavingsGbp: number;
  costGbp: number;
  roiYears: number;
  co2Tons: number;
}

export const EUR_TO_GBP = 0.86;

// Heuristic — calibrated to plausible mid-EU residential numbers.
export function calculate(input: ConfigInput): ConfigResult {
  const volume = input.area * input.ceiling;

  const climateFactor: Record<Climate, number> = {
    mild: 0.025, moderate: 0.035, cold: 0.048, alpine: 0.06,
  };
  const insulationFactor: Record<Insulation, number> = {
    low: 1.4, medium: 1.0, high: 0.7, passive: 0.45,
  };
  const buildingFactor: Record<BuildingType, number> = {
    house: 1.0, apartment: 0.85, office: 1.1, hotel: 1.15, hospital: 1.3, school: 1.05,
  };

  // Peak load in kW
  const peakLoadKw =
    volume * climateFactor[input.climate] * insulationFactor[input.insulation] * buildingFactor[input.buildingType];

  // Panel output ~100 W/m² of panel; assume coverage ~70% of floor area
  const panelOutputPerUnitKw = 0.18; // per 1.2 m² panel
  const coverageArea = input.area * 0.7;
  const panels = Math.max(8, Math.ceil(coverageArea / 1.2));

  // Install cost ≈ €280 per panel + €1500 manifold/control overhead
  const costEur = Math.round(panels * 280 + 1500);

  // Baseline gas/AC equivalent annual cost
  const baselineKwhPerYear = peakLoadKw * 1800; // approx full-load hours
  const baselineCost = baselineKwhPerYear * 0.12; // €/kWh gas+AC blend
  const radiantCost = baselineCost * 0.65; // ~35% savings
  const yearlySavingsEur = Math.round(baselineCost - radiantCost);

  const roiYears = yearlySavingsEur > 0 ? costEur / yearlySavingsEur : 99;
  const co2Tons = Math.round(baselineKwhPerYear * 0.00025 * 10) / 10;

  void panelOutputPerUnitKw;

  return {
    panels,
    peakLoadKw,
    yearlySavingsEur,
    costEur,
    yearlySavingsGbp: Math.round(yearlySavingsEur * EUR_TO_GBP),
    costGbp: Math.round(costEur * EUR_TO_GBP),
    roiYears,
    co2Tons,
  };
}

export function formatEuro(n: number) {
  return new Intl.NumberFormat("en-EU", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
}

export function formatPound(n: number) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(n);
}
