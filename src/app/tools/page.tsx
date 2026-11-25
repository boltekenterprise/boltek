"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Droplets,
  Bell,
  ShieldAlert,
  Sprout,
  Wrench,
  Building2,
  GraduationCap,
  Users,
  Flame,
  Gauge,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const TOOL_GROUPS = [
  {
    group: "Core Estimators & Assessments",
    tools: [
      {
        title: "Fire Hydrant Estimator",
        href: "/tools/hydrant-estimator",
        description: "Estimate landing valves, hose reels, riser pipes, and pump capacity by floors and area.",
        icon: Droplets,
      },
      {
        title: "Fire Alarm Estimator",
        href: "/tools/alarm-estimator",
        description: "Calculate smoke/heat detectors, manual call points, hooters, and control panel zones.",
        icon: Bell,
      },
      {
        title: "Fire Risk Assessment",
        href: "/tools/fire-risk-assessment",
        description: "Interactive 8-point building risk audit with instant risk score and action priorities.",
        icon: ShieldAlert,
      },
    ],
  },
  {
    group: "System Planning & Maintenance",
    tools: [
      {
        title: "Sprinkler System Estimator",
        href: "/tools/sprinkler-estimator",
        description: "Estimate sprinkler heads, branch spacing, and hazard class requirements.",
        icon: Sprout,
      },
      {
        title: "AMC Package Finder",
        href: "/tools/amc-package-finder",
        description: "Find the right Annual Maintenance Contract tier based on your installed equipment.",
        icon: Wrench,
      },
      {
        title: "System Requirement Check",
        href: "/tools/system-requirement-check",
        description: "Which fire systems does my building need? Check by building type, height, and area.",
        icon: Building2,
      },
    ],
  },
  {
    group: "Training, Selection & Engineering",
    tools: [
      {
        title: "Fire Safety Training Quote",
        href: "/tools/training-quote",
        description: "Estimate training duration, modules, and budget for your staff or organization.",
        icon: GraduationCap,
      },
      {
        title: "Evacuation Drill Planner",
        href: "/tools/drill-planner",
        description: "Generate a structured fire drill schedule, warden count, and assembly checklist.",
        icon: Users,
      },
      {
        title: "Extinguisher Selector",
        href: "/tools/extinguisher-selector",
        description: "Match fire classes (A, B, C, D, K) and room types to the exact extinguisher agent.",
        icon: Flame,
      },
      {
        title: "Pump & Tank Sizing",
        href: "/tools/pump-tank-sizing",
        description: "Engineering calculator for fire water tank volume, pump head (m), and flow rate (LPM).",
        icon: Gauge,
      },
    ],
  },
];

export default function ToolsHubPage() {
  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-burgundy-50 border border-burgundy-200 text-burgundy-700 text-xs font-semibold uppercase tracking-wider mb-4">
              <ShieldCheck className="w-4 h-4" />
              <span>BolteK Safety Tools</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-burgundy-900 tracking-tight">
              Fire Safety Calculators &amp; Planners
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Practical estimators, compliance checks, and engineering calculators designed for
              property owners, facility managers, engineers, and students in Nepal.
            </p>
          </div>

          <div className="space-y-12">
            {TOOL_GROUPS.map((section) => (
              <section key={section.group}>
                <h2 className="text-xl font-bold text-burgundy-900 mb-5 pb-2 border-b border-ivory-300">
                  {section.group}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.tools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <Link
                        key={tool.href}
                        href={tool.href}
                        className="group bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs hover:shadow-md hover:border-burgundy-300 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="w-11 h-11 rounded-xl bg-burgundy-50 text-burgundy-700 group-hover:bg-burgundy-600 group-hover:text-white transition-colors flex items-center justify-center mb-4">
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="text-lg font-bold text-burgundy-900 group-hover:text-scarlet-600 transition-colors">
                            {tool.title}
                          </h3>
                          <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                            {tool.description}
                          </p>
                        </div>
                        <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 group-hover:text-scarlet-600">
                          <span>Open Tool</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
