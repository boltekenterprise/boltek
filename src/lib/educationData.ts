export interface EncyclopediaTerm {
  slug: string;
  term: string;
  category: string;
  summary: string;
  details: string[];
}

export interface ArticlePost {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
}

export interface GuideItem {
  slug: string;
  title: string;
  standard: string;
  summary: string;
  steps: string[];
}

export const ENCYCLOPEDIA_TERMS: EncyclopediaTerm[] = [
  {
    slug: "fire-hydrant",
    term: "Fire Hydrant",
    category: "Water-Based Systems",
    summary: "A pressurized water connection point used by firefighters or trained staff to supply high-volume water during a fire.",
    details: [
      "Commonly installed as yard hydrants outdoors or landing valves on internal wet risers.",
      "Requires a dedicated fire water tank, jockey pump, main electric pump, and diesel backup pump.",
      "Must be tested regularly for static and residual pressure."
    ],
  },
  {
    slug: "pass-technique",
    term: "PASS Technique",
    category: "Extinguisher Operation",
    summary: "The 4-step method for operating a portable fire extinguisher: Pull, Aim, Squeeze, Sweep.",
    details: [
      "Pull the safety pin at the top of the extinguisher.",
      "Aim the nozzle or hose at the base of the fire.",
      "Squeeze the lever slowly and evenly.",
      "Sweep from side to side at the base until the fire is out."
    ],
  },
  {
    slug: "abc-extinguisher",
    term: "ABC Dry Chemical Extinguisher",
    category: "Extinguishers",
    summary: "A multi-purpose extinguisher effective on Class A (solids), Class B (flammable liquids), and Class C (electrical) fires.",
    details: [
      "Uses monoammonium phosphate powder to interrupt the chemical reaction of fire.",
      "Most common extinguisher for homes, offices, and commercial buildings in Nepal.",
      "Requires annual inspection and periodic refilling/hydro-testing."
    ],
  },
  {
    slug: "smoke-detector",
    term: "Smoke Detector",
    category: "Detection & Alarm",
    summary: "A sensing device that detects airborne smoke particles and triggers a fire alarm panel.",
    details: [
      "Photoelectric detectors are ideal for smoldering fires in offices and bedrooms.",
      "Available in conventional (zone-based) and addressable (pinpoint) types.",
      "Should be cleaned of dust every 6 months to prevent false alarms."
    ],
  },
];

export const ARTICLES: ArticlePost[] = [
  {
    slug: "fire-safety-tips-kathmandu-homes",
    title: "Essential Fire Safety Tips for Homes in Kathmandu",
    date: "2026-10-15",
    readTime: "4 min read",
    excerpt: "Practical steps every household can take to prevent electrical and kitchen fires.",
    content: [
      "Most residential fires in urban Nepal start from overloaded electrical sockets or unattended LPG/kitchen stoves.",
      "Keep at least one 4 kg ABC fire extinguisher near the kitchen or main exit, and ensure every family member knows the PASS technique.",
      "Install standalone smoke alarms in hallways and bedrooms, and never block stairwells or balconies."
    ],
  },
  {
    slug: "why-amc-matters-for-factories",
    title: "Why Annual Maintenance Contracts (AMC) Matter for Factories",
    date: "2026-09-28",
    readTime: "5 min read",
    excerpt: "Installing fire equipment is only half the job — regular testing keeps it ready when it counts.",
    content: [
      "Fire pumps, hydrant valves, and alarm panels can seize or lose pressure if left uninspected for months.",
      "An AMC ensures scheduled pressure tests, battery checks, and extinguisher refilling.",
      "It also keeps your compliance logbooks ready for insurance and municipal audits."
    ],
  },
  {
    slug: "choosing-right-fire-extinguisher-nepal",
    title: "How to Choose the Right Fire Extinguisher in Nepal",
    date: "2026-08-19",
    readTime: "4 min read",
    excerpt: "A quick breakdown of ABC, CO2, Foam, and Class K extinguishers for different spaces.",
    content: [
      "Use ABC Dry Powder for general offices, homes, and corridors.",
      "Use CO2 extinguishers for server rooms and electrical panels because they leave zero residue.",
      "Use Class K / Wet Chemical extinguishers for commercial kitchens."
    ],
  },
];

export const GUIDES: GuideItem[] = [
  {
    slug: "nepal-building-code-fire-safety-guide",
    title: "Nepal Building Code Fire Safety Overview",
    standard: "NBC 107 / NFPA",
    summary: "A structured guide to passive and active fire protection requirements for commercial and multi-story buildings.",
    steps: [
      "Identify building occupancy class and total height.",
      "Ensure protected escape routes, fire doors, and emergency lighting.",
      "Install required detection, alarm, extinguisher, and hydrant/sprinkler systems.",
      "Maintain an active AMC and conduct annual evacuation drills."
    ],
  },
  {
    slug: "how-to-run-office-fire-drill",
    title: "How to Run an Office Fire Evacuation Drill",
    standard: "Best Practice Guide",
    summary: "Step-by-step instructions for planning, executing, and reviewing a workplace fire drill.",
    steps: [
      "Appoint floor wardens and designate an outdoor assembly point.",
      "Notify staff (for announced drills) or coordinate with management.",
      "Trigger the alarm, time the evacuation, and complete headcount.",
      "Document bottlenecks and share a post-drill improvement summary."
    ],
  },
];

export const RESOURCES = [
  {
    title: "Monthly Fire Extinguisher Inspection Checklist",
    type: "Checklist",
    description: "Track pressure gauge, safety pin, hose condition, and inspection tags.",
  },
  {
    title: "Office Fire Evacuation Plan Template",
    type: "Template",
    description: "Ready-to-customize floor warden and assembly point template.",
  },
  {
    title: "PASS Technique Safety Poster (A3)",
    type: "Poster",
    description: "Printable wall poster for corridors, kitchens, and workspaces.",
  },
];
