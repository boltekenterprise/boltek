"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Droplets,
  ShieldAlert,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import RelatedResources from "@/components/RelatedResources";

const TOOLS = [
  {
    title: "Fire Hydrant Estimator",
    href: "/tools/hydrant-estimator",
    description: "Estimate landing valves, hose reels, riser pipes, and pump capacity by floors and area.",
    icon: Droplets,
  },
  {
    title: "Fire Risk Assessment",
    href: "/tools/fire-risk-assessment",
    description: "Complete a seven-section fire safety checklist, record findings, assign corrective actions, and download a PDF summary.",
    icon: ShieldAlert,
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOLS.map((tool) => {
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
                    <h2 className="text-lg font-bold text-burgundy-900 group-hover:text-scarlet-600 transition-colors">
                      {tool.title}
                    </h2>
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
          <RelatedResources context="fire safety tools and calculators in Nepal" currentKind="tool" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
