import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Compass,
  Wrench,
  Search,
  GraduationCap,
  Flame,
  Droplets,
  Bell,
  FileCheck2,
} from "lucide-react";
import { SERVICES_DATA, ServicePhase, INDUSTRIES_SERVED } from "@/data/services.data";
import RelatedResources from "@/components/RelatedResources";

export const metadata: Metadata = {
  title: "Fire Protection Engineering Services Nepal | BolteK Enterprise",
  description:
    "Authentic fire protection engineering in Nepal. BolteK Enterprise designs, installs, tests, and maintains NBC & NFPA-compliant fire hydrant, sprinkler, alarm, and suppression systems.",
  keywords: [
    "boltek",
    "boltek enterprise",
    "fire protection engineering nepal",
    "fire hydrant system design nepal",
    "fire alarm installation nepal",
    "sprinkler system nepal",
  ],
  alternates: {
    canonical: "https://boltekenterprise.com.np/services",
  },
  openGraph: {
    type: "website",
    url: "https://boltekenterprise.com.np/services",
    title: "Fire Protection Engineering Services Nepal | BolteK Enterprise",
    description:
      "Authentic fire protection engineering in Nepal. BolteK Enterprise designs, installs, tests, and maintains NBC & NFPA-compliant fire hydrant, sprinkler, alarm, and suppression systems.",
  },
};

const PHASE_ORDER: {
  phase: ServicePhase;
  heading: string;
  subheading: string;
  icon: React.ElementType;
}[] = [
  {
    phase: "Assess",
    heading: "01. Audit & Risk Assessment",
    subheading: "Identify hazards, egress gaps, and NBC/NFPA compliance requirements.",
    icon: Search,
  },
  {
    phase: "Protect",
    heading: "02. Active & Passive Protection",
    subheading: "Engineering and installation of hydrants, sprinklers, alarms, suppression, and fire doors.",
    icon: ShieldCheck,
  },
  {
    phase: "Maintain",
    heading: "03. Testing & Maintenance (AMC)",
    subheading: "Scheduled inspections, refilling, pump testing, and ongoing reliability.",
    icon: Wrench,
  },
  {
    phase: "Prepare People",
    heading: "04. Training & Emergency Drills",
    subheading: "Hands-on extinguisher training, warden certification, and evacuation drills.",
    icon: GraduationCap,
  },
  {
    phase: "Respond & Investigate",
    heading: "05. Forensic Fire Investigation",
    subheading: "Scientific origin-and-cause investigation and NFPA 921 reporting.",
    icon: Flame,
  },
];

const ENGINEERING_STEPS = [
  {
    step: "01",
    title: "Site Survey & Hazard Analysis",
    desc: "On-site evaluation of building layout, occupancy class, fire load, and water availability.",
  },
  {
    step: "02",
    title: "Code-Compliant Engineering",
    desc: "Hydraulic calculations, riser schematics, and BOQs aligned with Nepal Building Code (NBC 107) & NFPA.",
  },
  {
    step: "03",
    title: "Certified Installation",
    desc: "Execution by trained technicians using UL/FM/ISI-certified pumps, valves, detectors, and piping.",
  },
  {
    step: "04",
    title: "Testing, Handover & AMC",
    desc: "Hydrostatic pressure testing, system commissioning, staff training, and Annual Maintenance Contracts.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-ivory-100 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Engineering Authority Hero with Visual Graphic */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-burgundy-50 border border-burgundy-200 text-burgundy-700 text-xs font-semibold uppercase tracking-wider mb-4">
                <ShieldCheck className="w-4 h-4" />
                <span>Fire Protection Engineering • Nepal</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-burgundy-900 tracking-tight">
                Engineered Fire Protection Built for Nepal&apos;s Buildings
              </h1>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                BolteK Enterprise is a dedicated fire protection engineering company in Nepal. From
                hydraulic design and NBC/NFPA-compliant installations to testing, training, and AMC,
                we deliver end-to-end life safety systems you can rely on.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "Nepal Building Code (NBC 107)",
                  "NFPA & IS Standards",
                  "UL / FM / ISI Certified Equipment",
                  "Pan-Nepal Project Delivery",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-ivory-300 text-xs font-semibold text-burgundy-800 shadow-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-scarlet-500" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Engineering Schematic Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-burgundy-900 text-white p-6 sm:p-7 shadow-lg border border-burgundy-800 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-scarlet-500/15 blur-2xl pointer-events-none" />
                <p className="text-xs font-semibold uppercase tracking-wider text-ivory-300 mb-4">
                  Integrated Life Safety Architecture
                </p>
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-white/10 p-4 border border-white/10">
                    <Droplets className="w-6 h-6 text-scarlet-400 mb-2" />
                    <p className="text-sm font-bold">Hydrant &amp; Sprinklers</p>
                    <p className="text-xs text-ivory-200 mt-1">Wet risers, pumps &amp; automatic heads</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-4 border border-white/10">
                    <Bell className="w-6 h-6 text-amber-400 mb-2" />
                    <p className="text-sm font-bold">Detection &amp; Alarm</p>
                    <p className="text-xs text-ivory-200 mt-1">Addressable &amp; conventional loops</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-4 border border-white/10">
                    <Flame className="w-6 h-6 text-scarlet-400 mb-2" />
                    <p className="text-sm font-bold">Clean Agent &amp; Hood</p>
                    <p className="text-xs text-ivory-200 mt-1">Server rooms &amp; commercial kitchens</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-4 border border-white/10">
                    <FileCheck2 className="w-6 h-6 text-emerald-400 mb-2" />
                    <p className="text-sm font-bold">Audits &amp; AMC</p>
                    <p className="text-xs text-ivory-200 mt-1">NBC 107 compliance &amp; testing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Step Engineering Process */}
          <section className="mb-16 bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs">
            <div className="flex items-center gap-2.5 mb-6">
              <Compass className="w-5 h-5 text-burgundy-700" />
              <h2 className="text-xl font-bold text-burgundy-900">How We Engineer &amp; Deliver</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ENGINEERING_STEPS.map((item) => (
                <div key={item.step} className="border-l-2 border-burgundy-200 pl-4">
                  <span className="text-xs font-extrabold text-scarlet-600 tracking-wider">
                    STEP {item.step}
                  </span>
                  <h3 className="text-base font-bold text-burgundy-900 mt-1">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Structured Service Groups */}
          <div className="space-y-14">
            {PHASE_ORDER.map(({ phase, heading, subheading, icon: PhaseIcon }) => {
              const items = SERVICES_DATA.filter((s) => s.phase === phase);
              if (items.length === 0) return null;

              return (
                <section key={phase}>
                  <div className="flex items-start gap-3.5 mb-6 pb-3 border-b border-ivory-300">
                    <div className="w-10 h-10 rounded-xl bg-burgundy-100 text-burgundy-700 flex items-center justify-center shrink-0 mt-0.5">
                      <PhaseIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-burgundy-900">{heading}</h2>
                      <p className="text-sm text-gray-600 mt-0.5">{subheading}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs hover:shadow-md hover:border-burgundy-300 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-burgundy-50 text-burgundy-700">
                              {service.phase}
                            </span>
                            <PhaseIcon className="w-4 h-4 text-burgundy-300 group-hover:text-scarlet-500 transition-colors" />
                          </div>
                          <h3 className="text-lg font-bold text-burgundy-900 group-hover:text-scarlet-600 transition-colors">
                            {service.h1}
                          </h3>
                          <p className="mt-2 text-sm text-gray-600 leading-relaxed line-clamp-3">
                            {service.heroSubtext}
                          </p>
                        </div>
                        <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 group-hover:text-scarlet-600">
                          <span>View Service Details</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Industries We Protect */}
          <section className="mt-16 bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs">
            <div className="flex items-center gap-2.5 mb-4">
              <Building2 className="w-5 h-5 text-burgundy-700" />
              <h2 className="text-xl font-bold text-burgundy-900">Industries We Protect Across Nepal</h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {INDUSTRIES_SERVED.map((industry) => (
                <span
                  key={industry}
                  className="px-3.5 py-2 rounded-xl bg-ivory-50 border border-ivory-300 text-sm font-medium text-burgundy-900"
                >
                  {industry}
                </span>
              ))}
            </div>
          </section>

          {/* Bottom Engineering CTA */}
          <div className="mt-12 rounded-2xl bg-burgundy-900 text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Wrench className="w-5 h-5 text-scarlet-400" />
                <span>Need an Engineering Site Survey or BOQ?</span>
              </h2>
              <p className="text-sm text-ivory-200 mt-1">
                Speak directly with our fire protection engineers or check your building&apos;s requirements online.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/tools/system-requirement-check"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
              >
                Check Requirements
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-scarlet-500 hover:bg-scarlet-600 text-white text-sm font-semibold transition-colors"
              >
                <span>Request Site Inspection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <RelatedResources context="fire safety services in Nepal" currentKind="service" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
