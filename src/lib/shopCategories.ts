export interface ShopCategoryGroup {
  name: string;
  subcategories: string[];
}

export const SHOP_CATEGORIES: ShopCategoryGroup[] = [
  {
    name: "Fire Extinguishers",
    subcategories: [
      "ABC",
      "CO2",
      "Foam",
      "Kitchen (K-type)",
      "Clean Agent",
      "Trolley",
      "Fire Balls & Spray",
      "Cabinets",
    ],
  },
  {
    name: "Fire Alarm & Detection Systems",
    subcategories: [
      "Panels",
      "Smoke",
      "Heat",
      "Flame & Beam",
      "Call Points",
      "Hooters",
      "Gas & CO",
    ],
  },
  {
    name: "Fire Hydrant Systems",
    subcategories: [
      "Landing Valves",
      "Brigade Connections",
      "Hose Pipes",
      "Hose Reels",
      "Branch Pipes",
      "Hose Cabinets",
      "Pillar Hydrants",
    ],
  },
  {
    name: "Fire Fighting Valves & Controls",
    subcategories: [
      "Butterfly/Gate/Ball",
      "NRV",
      "Strainers & Joints",
      "Alarm Valves & Switches",
    ],
  },
  {
    name: "Fire Pumps & Sprinkler Systems",
    subcategories: ["Pump Sets", "Sprinkler Heads", "Pressure Tanks"],
  },
  {
    name: "Pipes, Fittings & Fabrication Supplies",
    subcategories: [
      "Fire Pipes",
      "Pipe Fittings",
      "Flanges & Gaskets",
      "Grooved Fittings",
      "Supports & Clamps",
      "Fabrication Supplies",
    ],
  },
  {
    name: "Fire Suppression Systems",
    subcategories: ["Clean Agent", "Kitchen Hood", "CO2 Flooding"],
  },
  {
    name: "Fire Doors & Passive Protection",
    subcategories: ["Steel", "Wooden", "Hermetic"],
  },
  {
    name: "Emergency Lighting & Safety Signs",
    subcategories: ["LED Exit Lights", "Photoluminescent Signs"],
  },
  {
    name: "Fire Safety & Rescue Equipment",
    subcategories: ["Fire Blankets", "Firefighter PPE", "Fire Tools"],
  },
];

export const MAIN_CATEGORY_NAMES = SHOP_CATEGORIES.map((c) => c.name);

export function getSubcategoriesFor(category: string): string[] {
  const found = SHOP_CATEGORIES.find(
    (c) => c.name.toLowerCase() === category.trim().toLowerCase()
  );
  return found ? found.subcategories : [];
}

export function slugifyProduct(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}
