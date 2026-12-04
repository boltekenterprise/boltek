"use client";
import { useEffect, useRef } from 'react';
import { Target, Eye, CheckCircle, Award, MapPin, Globe, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { PortfolioStats } from '@/types/portfolio';

interface AboutProps {
  stats: PortfolioStats | null;
}
const values = [
  { icon: CheckCircle, title: 'Reliability',      description: 'We inspect, test, and maintain fire protection systems in line with applicable requirements.' },
  { icon: Award,       title: 'Compliance',        description: 'Designs are developed with reference to applicable Nepal Building Code, NFPA, and IS requirements.' },
  { icon: Globe,       title: 'Innovation',        description: 'We use current fire safety technology and practices.' },
  { icon: MapPin,      title: 'Local Experience',  description: 'Experience with Nepal\'s building practices and regulatory environment.' },
];

const certifications = [
  'Nepal Building Code',
  'NFPA Standards',
  'Govt. of Nepal Registered',
  'Pan-Nepal Service Coverage',
];

export default function About({ stats }: AboutProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Stat cards: gradient Burgundy
  const statCards = [
    ...(stats && stats.projects > 0
      ? [{ stat: stats.projects.toLocaleString(), label: 'Portfolio Projects', desc: 'Across Nepal', bg: '#7C1929' }]
      : []),
    ...(stats && stats.clients > 0
      ? [{ stat: stats.clients.toLocaleString(), label: 'Unique Clients', desc: 'Listed in our portfolio', bg: '#6B1724' }]
      : []),
    ...(stats && stats.trainings > 0
      ? [{ stat: stats.trainings.toLocaleString(), label: 'Training Programs', desc: 'Evacuation Drills & Workshops', bg: '#5A121E' }]
      : []),
    { stat: '20+', label: 'Years of Expertise',      desc: 'In Fire Protection',                    bg: '#4B0F19' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen flex flex-col justify-center text-stone-900 relative py-16 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* ── Image Side ── */}
          <div className="relative animate-on-scroll">
            <div className="relative overflow-hidden shadow-2xl">
              {/* External hero image removed — render neutral placeholder block instead */}
              <div className="w-full h-[480px] bg-gradient-to-tr from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="flex flex-col items-center gap-3">
                    {certifications.map((cert, i) => (
                      <div key={i} className="bg-white px-4 py-2 rounded shadow-md text-sm font-semibold text-burgundy">
                        {cert}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Burgundy → transparent overlay */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(107,23,36,0.35) 0%, transparent 60%)' }}
              />
              {/* Certifications now shown in the main placeholder area */}
            </div>

            {/* Experience badge — Burgundy */}
            <div
              className="absolute -top-5 -right-5 w-28 h-28 flex flex-col items-center justify-center text-white shadow-xl rotate-3"
              style={{ background: '#6B1724', boxShadow: '0 12px 32px rgba(107,23,36,0.45)' }}
            >
              <span className="font-heading font-black text-3xl">20+</span>
              <span className="text-xs font-medium text-white/80 text-center leading-tight">Years Experience</span>
            </div>
          </div>

          {/* ── Content Side ── */}
          <div>
            <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-6 animate-on-scroll">
              <div>
                {/* Burgundy eyebrow */}
                <span className="text-xs font-semibold tracking-[0.2em] uppercase font-heading" style={{ color: '#6B1724' }}>
                  Fire Safety Engineering
                </span>
                <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-stone-900 mt-2 mb-3 leading-[1.15]">
                  Fire Protection Engineering in{' '}
                  <span style={{ color: '#6B1724' }}>Nepal</span>
                </h2>
                <div className="section-divider" />
              </div>
              <Link
                href="/about"
                className="group flex items-center gap-2 text-xs font-bold tracking-wider font-heading uppercase transition-colors whitespace-nowrap"
                style={{ color: '#6B1724' }}
              >
                Learn More About Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="animate-on-scroll space-y-4 text-stone-600 leading-relaxed font-light mb-8">
              <p>
                <strong className="text-stone-900 font-semibold">BolteK Enterprise Pvt. Ltd.</strong> provides fire protection engineering in Nepal. For more than two decades, the company has designed and installed code-compliant systems for hotels, hospitals, offices, and industrial facilities.
              </p>
              <p>
                Our team works with project stakeholders to assess building use, identify fire risks, and plan systems with applicable codes and site requirements in mind.
              </p>
              <p>
                We support projects in Kathmandu Valley and other areas of Nepal with design, installation, testing, maintenance, and training.
              </p>
            </div>

            {/* Mission & Vision — White card with Burgundy icons */}
            <div className="animate-on-scroll grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { icon: Target, label: 'Our Mission', text: 'Provide fire protection systems and training to help protect people and property across Nepal.' },
                { icon: Eye,    label: 'Our Vision',  text: 'A Nepal where every building, community, and institution is equipped and prepared against fire emergencies.' },
              ].map(({ icon: Icon, label, text }, i) => (
                <div key={i} className="bg-white border border-burgundy/10 p-5 shadow-[0_4px_20px_rgba(107,23,36,0.04)]" style={{ borderLeftColor: '#6B1724', borderLeftWidth: '3px' }}>
                  <Icon className="w-8 h-8 mb-3" style={{ color: '#6B1724' }} />
                  <h4 className="font-heading font-bold text-lg text-stone-900 mb-1">{label}</h4>
                  <p className="text-stone-600 text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>

            {/* Values */}
            <div className="animate-on-scroll grid grid-cols-2 gap-3">
              {values.map((value, i) => {
                const Icon = value.icon;
                const colors = ['#6B1724', '#6B1724', '#6B1724', '#6B1724'];
                return (
                  <div key={i} className="flex items-start gap-2.5">
                    <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: colors[i] }} />
                    <div>
                      <p className="text-stone-900 font-bold text-base">{value.title}</p>
                      <p className="text-stone-600 text-sm leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Experience and service stats ── */}
        <div className="mt-20">
          <div className="text-center mb-10 animate-on-scroll">
            <h3 className="font-heading font-black text-3xl text-stone-900">
              <span style={{ color: '#6B1724' }}>BolteK Enterprise</span> at a glance
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {statCards.map((item, i) => (
              <div
                key={i}
                className="animate-on-scroll text-white p-6 text-center hover:-translate-y-1 transition-transform duration-300"
                style={{ background: item.bg, transitionDelay: `${i * 80}ms` }}
              >
                <div className="font-heading font-black text-4xl mb-1">{item.stat}</div>
                <div className="font-heading font-bold text-base mb-1">{item.label}</div>
                <div className="text-white/80 text-xs font-medium">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
