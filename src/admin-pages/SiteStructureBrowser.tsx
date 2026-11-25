"use client";

import Link from "next/link";
import {
  FolderTree,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  BookOpen,
  Wrench,
  ShoppingBag,
  Briefcase,
  Layers,
} from "lucide-react";

interface SubpageInfo {
  name: string;
  href: string;
  description: string;
  tabs?: string[];
}

interface PageSectionInfo {
  pageTitle: string;
  hubHref: string;
  icon: React.ElementType;
  description: string;
  subpages: SubpageInfo[];
}

const SITE_STRUCTURE: PageSectionInfo[] = [
  {
    pageTitle: "Education & Knowledge Base",
    hubHref: "/education",
    icon: BookOpen,
    description: "Educational portal with glossary, articles, video courses, workshops, and downloadable materials.",
    subpages: [
      {
        name: "Boltekpedia (A–Z Glossary)",
        href: "/education/boltekpedia",
        description: "Searchable dictionary of fire protection terms, technical explainers & equipment types.",
        tabs: ["All Terms", "Search", "Detail View: /[term]"],
      },
      {
        name: "Articles & Insights",
        href: "/education/articles",
        description: "Safety insights, maintenance advice, and best practices for Nepal.",
        tabs: ["Recent Articles", "Detail View: /[post]"],
      },
      {
        name: "Recorded Courses",
        href: "/education/courses",
        description: "Structured video courses on fire awareness, warden duties, and pump operations.",
        tabs: ["Course List", "Syllabus / Modules", "Detail View: /[course]"],
      },
      {
        name: "Workshops & Trainings",
        href: "/education/workshops",
        description: "On-site corporate, industrial, and school live-fire and evacuation sessions.",
        tabs: ["Corporate", "Industrial", "School & Community"],
      },
      {
        name: "How-To Guides & Standards",
        href: "/education/guides",
        description: "Long-form NBC 107 and NFPA standard explainers.",
        tabs: ["Guide Index", "Step-by-Step View: /[guide]"],
      },
      {
        name: "Downloadable Resources",
        href: "/education/resources",
        description: "Free printable checklists, evacuation templates, and PASS posters.",
        tabs: ["Checklists", "Templates", "Safety Posters"],
      },
    ],
  },
  {
    pageTitle: "Interactive Safety Tools",
    hubHref: "/tools",
    icon: Wrench,
    description: "Interactive estimators, self-audit checks, and engineering calculators.",
    subpages: [
      {
        name: "Fire Hydrant Estimator",
        href: "/tools/hydrant-estimator",
        description: "Estimate landing valves, hose reels, and pump LPM capacity.",
        tabs: ["Building Specs", "Calculated Requirements", "Inspection Request"],
      },
      {
        name: "Fire Alarm Estimator",
        href: "/tools/alarm-estimator",
        description: "Calculate smoke/heat detectors, call points, and panel loops.",
        tabs: ["Addressable vs Conventional", "Loop Size"],
      },
      {
        name: "Fire Risk Assessment",
        href: "/tools/fire-risk-assessment",
        description: "8-point building life safety self-audit with compliance score.",
        tabs: ["Audit Checklist", "Risk Level Output"],
      },
      {
        name: "Sprinkler System Estimator",
        href: "/tools/sprinkler-estimator",
        description: "Automatic sprinkler head counts by hazard classification.",
        tabs: ["Light", "Ordinary", "Extra Hazard"],
      },
      {
        name: "AMC Package Finder",
        href: "/tools/amc-package-finder",
        description: "Match equipment inventory to Annual Maintenance Contract tiers.",
        tabs: ["Basic Office", "Commercial Standard", "Industrial Enterprise"],
      },
      {
        name: "System Requirement Check",
        href: "/tools/system-requirement-check",
        description: "Which fire systems does my building need by height & use?",
        tabs: ["Residential", "Commercial", "Industrial", "Hospital"],
      },
      {
        name: "Training Quote Calculator",
        href: "/tools/training-quote",
        description: "Estimate staff training duration and batch sizes.",
        tabs: ["Awareness", "Hands-on", "Warden Certification"],
      },
      {
        name: "Evacuation Drill Planner",
        href: "/tools/drill-planner",
        description: "Warden ratios and target evacuation time calculator.",
        tabs: ["Occupancy Inputs", "Warden Requirements"],
      },
      {
        name: "Extinguisher Selector",
        href: "/tools/extinguisher-selector",
        description: "Match fire classes and areas to the proper extinguishing agent.",
        tabs: ["Office / Home", "Server Room", "Kitchen", "Flammable"],
      },
      {
        name: "Pump & Tank Sizing",
        href: "/tools/pump-tank-sizing",
        description: "Engineering calculator for water volume, static head, and pump pressure.",
        tabs: ["Flow Rate (LPM)", "Tank Liters", "Total Head (m)"],
      },
    ],
  },
  {
    pageTitle: "Services & Engineering",
    hubHref: "/services",
    icon: ShieldCheck,
    description: "End-to-end fire protection engineering, testing, maintenance, and forensic investigation.",
    subpages: [
      {
        name: "Audit & Risk Assessment",
        href: "/services/fire-safety-audit-risk-assessment",
        description: "Fire load analysis, life safety audit, and NBC 107 compliance.",
        tabs: ["Overview", "Process Steps", "Why BolteK", "FAQs"],
      },
      {
        name: "Fire Fighting Systems (Hydrants & Sprinklers)",
        href: "/services/fire-fighting-systems",
        description: "Internal wet risers, yard hydrants, and automatic sprinkler systems.",
        tabs: ["Overview", "Engineering Specs", "Standards", "Inquiry"],
      },
      {
        name: "Fire Detection & Alarm Systems",
        href: "/services/fire-detection-alarm-systems",
        description: "Addressable and conventional fire alarm loops and sounders.",
        tabs: ["Addressable", "Conventional", "Smoke/Heat", "FAQs"],
      },
      {
        name: "Fire Suppression Systems",
        href: "/services/fire-suppression-systems",
        description: "Clean agent gas flooding and commercial kitchen hood suppression.",
        tabs: ["Clean Agent Gas", "Kitchen Hood", "Server Rooms"],
      },
      {
        name: "Fire Doors & Passive Protection",
        href: "/services/fire-doors-passive-protection",
        description: "Fire-rated doors, intumescent seals, and compartmentalization.",
        tabs: ["60/120 min Doors", "Compartmentation", "Exit Hardware"],
      },
      {
        name: "AMC & Equipment Maintenance",
        href: "/services/amc-fire-safety-equipment",
        description: "Quarterly testing, refilling, and 24/7 breakdown callouts.",
        tabs: ["Quarterly Inspection", "Refill Services", "Pump Testing"],
      },
      {
        name: "Fire Safety Training & Drills",
        href: "/services/fire-safety-training",
        description: "Practical live-fire training and unannounced evacuation drills.",
        tabs: ["Live Fire", "Evacuation", "Certification"],
      },
    ],
  },
  {
    pageTitle: "Portfolio & Case Studies",
    hubHref: "/portfolio",
    icon: Briefcase,
    description: "Completed project references across diverse industries in Nepal.",
    subpages: [
      { name: "Hotels & Hospitality", href: "/portfolio?industry=hotels", description: "Resorts, hotels, and luxury banquet installations." },
      { name: "Hospitals & Healthcare", href: "/portfolio?industry=hospitals", description: "Multi-specialty hospitals with clean agent and wet risers." },
      { name: "Industrial & Manufacturing", href: "/portfolio?industry=industrial", description: "Warehouses, factories, and hazardous material storage." },
      { name: "Commercial High-Rises", href: "/portfolio?industry=commercial", description: "Corporate headquarters, banks, and IT parks." },
      { name: "Residential Buildings", href: "/portfolio?industry=residential", description: "Apartments, housing societies, and private residences." },
      { name: "Educational Institutions", href: "/portfolio?industry=education", description: "Universities, colleges, and school campuses." },
    ],
  },
  {
    pageTitle: "Equipment Shop",
    hubHref: "/shop",
    icon: ShoppingBag,
    description: "Certified fire safety hardware, equipment, and personal protective gear.",
    subpages: [
      { name: "Fire Extinguishers", href: "/shop?category=extinguishers", description: "ABC powder, CO₂, Clean Agent, Foam & Class K." },
      { name: "Hydrants & Hose Reels", href: "/shop?category=hydrant", description: "Landing valves, branch pipes, hoses & cabinets." },
      { name: "Alarms & Detectors", href: "/shop?category=alarms", description: "Smoke, heat, MCP, sounders & control panels." },
      { name: "Suppression Systems", href: "/shop?category=suppression", description: "Gas cylinders, release valves & nozzles." },
      { name: "Safety & PPE Gear", href: "/shop?category=ppe", description: "Fire suits, helmets, blankets & signage." },
    ],
  },
];

export default function SiteStructureBrowser() {
  return (
    <div className="space-y-8">
      {/* Overview Banner */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <FolderTree className="w-6 h-6 text-flame-700" />
            <h1 className="text-xl font-bold text-gray-900">Site Hierarchy &amp; Page Directory</h1>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Browse all top-level sections, subpages, dynamic routes, and internal tabs across the BolteK portal.
          </p>
        </div>
      </div>

      {/* Structured Sections */}
      <div className="space-y-6">
        {SITE_STRUCTURE.map((section) => {
          const SectionIcon = section.icon;
          return (
            <div key={section.pageTitle} className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-flame-50 text-flame-700 flex items-center justify-center shrink-0">
                    <SectionIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-gray-900">{section.pageTitle}</h2>
                    <p className="text-xs text-gray-500">{section.description}</p>
                  </div>
                </div>
                <Link
                  href={section.hubHref}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-flame-700 hover:text-flame-600 px-3 py-1.5 rounded-lg border border-flame-200 bg-flame-50"
                >
                  <span>Visit Hub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Subpages Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
                {section.subpages.map((sub) => (
                  <div
                    key={sub.href}
                    className="p-4 rounded-lg border border-gray-150 bg-gray-50/50 hover:bg-white hover:border-flame-200 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-gray-900">{sub.name}</span>
                        <Link
                          href={sub.href}
                          target="_blank"
                          className="text-gray-400 hover:text-flame-700"
                          title="Open Page"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                        {sub.description}
                      </p>
                    </div>

                    {sub.tabs && sub.tabs.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-gray-200/60">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1.5 flex items-center gap-1">
                          <Layers className="w-3 h-3 text-gray-400" />
                          <span>Tabs / Sub-views</span>
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {sub.tabs.map((tab) => (
                            <span
                              key={tab}
                              className="px-2 py-0.5 rounded bg-white border border-gray-200 text-[10px] font-medium text-gray-600"
                            >
                              {tab}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
