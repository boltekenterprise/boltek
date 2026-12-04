"use client";

import Link from "next/link";
import { SERVICES_DATA, ServicePhase } from "@/data/services.data";
import {
  Flame,
  ShieldCheck,
  Wrench,
  GraduationCap,
  Search,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const PHASE_ICON: Record<ServicePhase, React.ElementType> = {
  Assess: Search,
  Protect: ShieldCheck,
  Maintain: Wrench,
  "Prepare People": GraduationCap,
  "Respond & Investigate": Flame,
};

const FEATURED_SLUGS = [
  "fire-safety-audit-risk-assessment",
  "fire-fighting-systems",
  "fire-detection-alarm-systems",
  "fire-suppression-systems",
  "amc-fire-safety-equipment",
  "fire-safety-training",
];

export default function Services() {
  const featuredServices = FEATURED_SLUGS.map((slug) =>
    SERVICES_DATA.find((s) => s.slug === slug)
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section id="services" className="py-20 bg-ivory-100 border-b border-ivory-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-burgundy-50 border border-burgundy-200 text-burgundy-700 text-xs font-semibold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Fire Protection Engineering</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-burgundy-900 tracking-tight">
              Fire Safety Engineering &amp; Protection Services in Nepal
            </h2>
            <p className="mt-3 text-base text-gray-600 leading-relaxed">
              From risk audits and hydraulic system design to certified installation, AMC, and
              staff training — built to Nepal Building Code (NBC 107) and NFPA standards.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-burgundy-600 hover:bg-burgundy-700 text-white text-sm font-semibold transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Explore All {SERVICES_DATA.length} Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 6 Core Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredServices.map((service) => {
            const Icon = PHASE_ICON[service.phase] || ShieldCheck;
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs hover:shadow-md hover:border-burgundy-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-burgundy-50 text-burgundy-700 group-hover:bg-burgundy-600 group-hover:text-white transition-colors flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-ivory-100 text-burgundy-800 border border-ivory-300">
                      {service.phase}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-burgundy-900 group-hover:text-scarlet-600 transition-colors">
                    {service.h1}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {service.heroSubtext}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-ivory-200 flex items-center justify-between text-sm font-semibold text-burgundy-700 group-hover:text-scarlet-600">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        <p className="mt-8 text-sm leading-relaxed text-gray-600">
          Need a{' '}
          <Link href="/services/fire-safety-consulting" className="font-semibold text-burgundy-700 underline underline-offset-2">
            fire safety consultant in Nepal
          </Link>{' '}
          for design and NBC/NFPA guidance, or a{' '}
          <Link href="/services" className="font-semibold text-burgundy-700 underline underline-offset-2">
            fire safety contractor in Nepal
          </Link>{' '}
          for installation and maintenance? Explore the relevant service details.
        </p>

        {/* Standards & Quick Action Strip */}
        <div className="mt-10 rounded-2xl bg-white border border-ivory-300 px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-burgundy-800">
            {[
              "NBC 107 Compliant",
              "NFPA & IS Standards",
              "UL / FM / ISI Equipment",
              "Pan-Nepal Execution",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-scarlet-500" />
                {item}
              </span>
            ))}
          </div>
          <Link
            href="/tools/system-requirement-check"
            className="text-xs font-bold uppercase tracking-wider text-scarlet-600 hover:text-burgundy-800 inline-flex items-center gap-1 shrink-0"
          >
            <span>Check What Your Building Needs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
