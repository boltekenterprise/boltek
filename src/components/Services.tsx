"use client";

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SERVICES_DATA, ServicePhase } from '@/data/services.data';
import {
  Flame,
  ShieldCheck,
  Wrench,
  GraduationCap,
  Search,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

const PHASE_CONFIG: Record<
  ServicePhase,
  {
    label: string;
    number: string;
    description: string;
    icon: React.ElementType;
  }
> = {
  Assess: {
    label: 'Audit & Risk Assessment',
    number: '01',
    description:
      'Systematic inspection of structural fire loads, life safety provisions, egress paths, and NBC/NFPA regulatory compliance.',
    icon: Search,
  },
  Protect: {
    label: 'Active & Passive Protection',
    number: '02',
    description:
      'Engineering and installation of wet/dry hydrants, automatic sprinklers, addressable fire alarms, clean agent gas, and fire doors.',
    icon: ShieldCheck,
  },
  Maintain: {
    label: 'Testing & Maintenance',
    number: '03',
    description:
      'Proactive quarterly system inspections, certified fire extinguisher refilling, pump performance testing, and 24/7 breakdown support.',
    icon: Wrench,
  },
  'Prepare People': {
    label: 'Training & Emergency Drills',
    number: '04',
    description:
      'Practical live-fire extinguisher training, floor warden certification, and unannounced evacuation drills for staff safety.',
    icon: GraduationCap,
  },
  'Respond & Investigate': {
    label: 'Forensic Fire Investigation',
    number: '05',
    description:
      'Scientific reconstruction of fire events, burn pattern mapping, electrical arc analysis, and NFPA 921 forensic reporting.',
    icon: Flame,
  },
};

const PHASES_ORDER: ServicePhase[] = [
  'Assess',
  'Protect',
  'Maintain',
  'Prepare People',
  'Respond & Investigate',
];

// ─────────────────────────────────────────────
// Homepage: compact phase-summary card grid
// ─────────────────────────────────────────────
function HomepaseServices() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-on-scroll">
      {PHASES_ORDER.map((phase) => {
        const phaseInfo = PHASE_CONFIG[phase];
        const PhaseIcon = phaseInfo.icon;
        const phaseServices = SERVICES_DATA.filter((s) => s.phase === phase);

        return (
          <div
            key={phase}
            className="bg-white border border-stone-200 flex flex-col justify-between group hover:border-[#6B1724] transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1"
            style={{ borderTopColor: '#6B1724', borderTopWidth: '4px' }}
          >
            <div className="p-6">
              {/* Icon + title row */}
              <div className="flex items-center gap-3.5 mb-4">
                <div
                  className="w-11 h-11 flex items-center justify-center text-white flex-shrink-0 shadow-sm"
                  style={{ backgroundColor: '#6B1724' }}
                >
                  <PhaseIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-stone-950 group-hover:text-[#6B1724] transition-colors leading-snug tracking-tight">
                    {phaseInfo.label}
                  </h3>
                  <span className="text-xs text-stone-500 font-sans font-semibold">
                    {phaseServices.length}{' '}
                    {phaseServices.length === 1 ? 'Service' : 'Services'}
                  </span>
                </div>
              </div>

              <p className="text-stone-700 text-sm leading-relaxed mb-5 font-sans font-normal">
                {phaseInfo.description}
              </p>

              {/* Service list */}
              <ul className="space-y-2 mb-6 pt-3.5 border-t border-stone-100">
                {phaseServices.map((s) => (
                  <li
                    key={s.slug}
                    className="flex items-center gap-2 text-xs font-sans font-medium text-stone-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#6B1724] flex-shrink-0" />
                    <span className="line-clamp-1">{s.h1}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer CTA */}
            <Link
              href={`/services/${phaseServices[0]?.slug ?? 'fire-safety-audit-risk-assessment'}`}
              className="inline-flex items-center justify-between mx-6 mb-6 pt-4 border-t border-stone-200 text-xs font-bold font-sans uppercase tracking-wider text-[#6B1724] hover:gap-2.5 transition-all"
            >
              <span>View Phase Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────
// /services page: Chrome-style tab browser
// ─────────────────────────────────────────────
function ChromeTabServices() {
  const [activePhase, setActivePhase] = useState<ServicePhase>('Assess');
  const activeConfig = PHASE_CONFIG[activePhase];
  const ActiveIcon = activeConfig.icon;
  const activeServices = SERVICES_DATA.filter((s) => s.phase === activePhase);

  return (
    <div className="animate-on-scroll">
      {/* Tab Bar */}
      <div className="flex items-end overflow-x-auto border-b-2 border-stone-300 gap-0 pb-0">
        {PHASES_ORDER.map((phase) => {
          const cfg = PHASE_CONFIG[phase];
          const PhaseIcon = cfg.icon;
          const isActive = activePhase === phase;
          const phaseCount = SERVICES_DATA.filter((s) => s.phase === phase).length;

          return (
            <button
              key={phase}
              onClick={() => setActivePhase(phase)}
              aria-selected={isActive}
              role="tab"
              className="group relative flex items-center gap-2.5 px-5 sm:px-6 py-3.5 sm:py-4 flex-shrink-0 transition-all duration-200 select-none outline-none"
              style={{
                backgroundColor: isActive ? '#fff' : '#f5f4f0',
                borderTop: isActive ? '3px solid #6B1724' : '3px solid transparent',
                borderLeft: isActive ? '1px solid #d6d3d1' : '1px solid transparent',
                borderRight: isActive ? '1px solid #d6d3d1' : '1px solid transparent',
                borderBottom: isActive ? '2px solid #fff' : '2px solid transparent',
                marginBottom: isActive ? '-2px' : '0',
                borderRadius: '4px 4px 0 0',
              }}
            >
              {/* Burgundy top accent on hover (inactive only) */}
              {!isActive && (
                <span
                  className="absolute top-0 left-0 right-0 h-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ backgroundColor: '#6B1724' }}
                />
              )}

              <PhaseIcon
                className="w-4 h-4 flex-shrink-0 transition-colors"
                style={{ color: isActive ? '#6B1724' : '#57534e' }}
              />

              <span
                className="font-sans font-bold text-sm sm:text-base whitespace-nowrap transition-colors"
                style={{ color: isActive ? '#1c1917' : '#44403c' }}
              >
                {cfg.label}
              </span>

              <span
                className="inline-flex items-center justify-center rounded-full text-xs font-bold font-sans px-2 py-0.5 leading-none min-w-[22px] transition-colors"
                style={{
                  backgroundColor: isActive ? '#6B1724' : '#d6d3d1',
                  color: isActive ? '#fff' : '#44403c',
                }}
              >
                {phaseCount}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Panel */}
      <div className="border border-t-0 border-stone-300 bg-white">
        {/* Panel Header */}
        <div
          className="flex items-start gap-5 sm:gap-8 px-7 sm:px-10 lg:px-12 py-7 sm:py-9 border-b-2 border-stone-200"
          style={{ backgroundColor: '#f5f4f0' }}
        >
          <div
            className="w-12 h-12 flex items-center justify-center text-white flex-shrink-0 shadow-md"
            style={{ backgroundColor: '#6B1724' }}
          >
            <ActiveIcon className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap mb-2">
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-stone-950 leading-tight tracking-tight">
                {activeConfig.label}
              </h3>
              <span
                className="font-sans text-xs font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-sm"
                style={{ backgroundColor: '#6B1724', color: '#fff' }}
              >
                Phase {activeConfig.number}
              </span>
            </div>
            <p className="text-stone-700 text-base sm:text-lg mt-1 leading-relaxed font-sans font-normal max-w-2xl">
              {activeConfig.description}
            </p>
          </div>
          <span
            className="font-heading font-black text-6xl sm:text-7xl leading-none flex-shrink-0 select-none hidden lg:block"
            style={{ color: 'rgba(107,23,36,0.10)' }}
          >
            {activeConfig.number}
          </span>
        </div>

        {/* Service Cards Grid */}
        <div className="p-7 sm:p-9 lg:p-11">
          <div
            className="grid gap-5 sm:gap-6"
            style={{
              gridTemplateColumns:
                activeServices.length === 1
                  ? '1fr'
                  : activeServices.length === 2
                  ? 'repeat(auto-fill, minmax(360px, 1fr))'
                  : 'repeat(auto-fill, minmax(300px, 1fr))',
            }}
          >
            {activeServices.map((service, idx) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between border-2 border-stone-200 hover:border-[#6B1724] bg-white hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                <div
                  className="h-1 w-full"
                  style={{ backgroundColor: '#6B1724', opacity: 0.35 }}
                />
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <span
                    className="font-heading font-black text-3xl leading-none mb-3 select-none block"
                    style={{ color: 'rgba(107,23,36,0.13)' }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h4 className="font-heading font-bold text-lg sm:text-xl text-stone-950 leading-snug group-hover:text-[#6B1724] transition-colors tracking-tight mb-3">
                    {service.h1}
                  </h4>
                  <p className="font-sans text-sm sm:text-base text-stone-700 leading-relaxed line-clamp-3 mb-5 flex-1">
                    {service.heroSubtext}
                  </p>
                  <div className="flex items-center gap-2 pt-4 border-t border-stone-200">
                    <span
                      className="font-sans font-bold text-sm group-hover:underline transition-all"
                      style={{ color: '#6B1724' }}
                    >
                      View Full Details
                    </span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      style={{ color: '#6B1724' }}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Root export — routes to the right layout
// ─────────────────────────────────────────────
export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isServicesPage = pathname === '/services';

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.05 }
    );
    sectionRef.current
      ?.querySelectorAll('.animate-on-scroll')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="flex flex-col justify-center bg-transparent text-stone-950 relative py-14 sm:py-20 antialiased font-sans"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        {/* ── Section Header ── */}
        <div className="mb-10 animate-on-scroll">
          <span
            className="text-xs font-bold tracking-[0.2em] uppercase font-heading"
            style={{ color: '#6B1724' }}
          >
            Elite Safety Infrastructure
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-stone-950 mt-2 mb-3 leading-[1.15] tracking-tight">
            Engineered Safety <span style={{ color: '#6B1724' }}>Services</span>
          </h2>
          <div className="section-divider mb-3" />
          <p className="text-stone-700 max-w-2xl text-base sm:text-lg leading-relaxed font-sans font-normal">
            {isServicesPage
              ? 'Explore all 13 specialized fire protection services across the complete life safety lifecycle — from audits and installations to maintenance and forensic investigation.'
              : 'Delivering end-to-end fire and life safety engineering — audits, system installations, certified maintenance, and training across Nepal.'}
          </p>
        </div>

        {/* ── Chrome Tab UI — both homepage and /services ── */}
        <ChromeTabServices />

        {/* ── Bottom Callout Banner ── */}
        <div className="animate-on-scroll mt-14">
          <div
            className="p-6 sm:p-8 text-white relative overflow-hidden shadow-lg"
            style={{ background: '#6B1724' }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at 30% 50%, rgba(255,255,255,0.08) 0%, transparent 60%)',
              }}
            />
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h3 className="font-heading font-black text-2xl sm:text-3xl mb-1.5 tracking-tight">
                  Need NBC &amp; NFPA Compliance in Nepal?
                </h3>
                <p className="text-white/90 text-sm sm:text-base font-sans font-normal">
                  Speak directly with our engineers to schedule site surveys or request technical quotes.
                </p>
              </div>
              <a
                href="https://wa.me/9779766866032?text=Hello%20BolteK,%20I%20would%20like%20to%20request%20a%20free%20fire%20safety%20assessment."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white font-bold font-heading px-8 py-3.5 text-xs tracking-wider uppercase hover:bg-stone-100 transition-colors shadow-xl whitespace-nowrap flex-shrink-0"
                style={{ color: '#6B1724' }}
              >
                Book Free Assessment
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
