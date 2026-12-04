"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import {
  SERVICES_DATA,
  INDUSTRIES_SERVED,
  ServiceData,
} from '@/data/services.data';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Building2,
  PhoneCall,
  FileCheck,
} from 'lucide-react';
import RelatedResources from '@/components/RelatedResources';

interface ServicePageTemplateProps {
  service: ServiceData;
}

export default function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // Find index in master lifecycle list to determine Prev and Next
  const currentIndex = SERVICES_DATA.findIndex((s) => s.slug === service.slug);
  const prevIndex = (currentIndex - 1 + SERVICES_DATA.length) % SERVICES_DATA.length;
  const nextIndex = (currentIndex + 1) % SERVICES_DATA.length;

  const prevService = SERVICES_DATA[prevIndex];
  const nextService = SERVICES_DATA[nextIndex];

  // Resolve related services by slug
  const relatedServices = service.relatedServiceSlugs
    .map((slug) => SERVICES_DATA.find((s) => s.slug === slug))
    .filter((s): s is ServiceData => s !== undefined);

  return (
    <div className="min-h-screen bg-ivory text-stone-900 flex flex-col antialiased font-sans">
      <Navbar />

      <main className="flex-grow pt-24 pb-16">
        {/* ── Hero Section ── */}
        <section className="bg-stone-950 text-white relative overflow-hidden py-14 sm:py-20 border-b border-stone-800">
          {/* Subtle burgundy background glow */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              background: 'radial-gradient(circle at 80% 20%, rgba(107, 23, 36, 0.85) 0%, transparent 65%)',
            }}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <span
                className="inline-block px-3.5 py-1 text-xs font-bold uppercase tracking-widest rounded mb-4 font-heading shadow-sm"
                style={{ backgroundColor: '#6B1724', color: '#FAF9F6' }}
              >
                Lifecycle Phase: {service.phase}
              </span>
              <h1 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white mb-4 leading-tight tracking-tight">
                {service.h1}
              </h1>
              <p className="text-[#F3EFE6] text-base sm:text-lg leading-relaxed mb-8 font-sans font-normal opacity-95">
                {service.heroSubtext}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/9779766866032?text=${encodeURIComponent(service.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-heading font-bold px-6 py-3.5 text-xs sm:text-sm tracking-wider uppercase bg-[#25D366] text-white hover:bg-[#20bd5a] transition-all shadow-lg hover:scale-105"
                >
                  <PhoneCall className="w-4 h-4" />
                  Request Service Assessment
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 font-heading font-bold px-6 py-3.5 text-xs sm:text-sm tracking-wider uppercase border border-white/40 text-white hover:bg-white/10 transition-colors"
                >
                  Explore All Services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Main Content Grid ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column - Main Details (2 cols) */}
            <div className="lg:col-span-2 space-y-12">

              {service.slug === 'amc-fire-safety-equipment' && (
                <section
                  aria-labelledby="extinguisher-refilling-rates"
                  className="bg-white p-6 sm:p-8 border border-stone-300 shadow-sm"
                >
                  <h2
                    id="extinguisher-refilling-rates"
                    className="font-heading font-bold text-2xl sm:text-3xl text-stone-950 mb-2"
                  >
                    Fire Extinguisher Refilling Rates
                  </h2>
                  <p className="text-stone-700 text-sm sm:text-base mb-6">
                    Refilling is NPR 500 per kg for both extinguisher types.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {['ABC Dry Powder', 'CO2'].map((type) => (
                      <div
                        key={type}
                        className="border border-stone-200 bg-stone-50 p-5"
                      >
                        <h3 className="font-heading font-bold text-lg text-stone-950">
                          {type}
                        </h3>
                        <p className="mt-2 text-2xl font-black text-[#6B1724]">
                          NPR 500 <span className="text-base font-semibold">/ kg</span>
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-stone-700">
                    Rates are per kilogram of extinguisher charge. Each cylinder is inspected before refilling.
                  </p>
                </section>
              )}
              
              {/* What We Do */}
              <section className="bg-white p-6 sm:p-8 border border-stone-300 shadow-sm rounded-none">
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-stone-950 mb-4 flex items-center gap-2.5">
                  <ShieldCheck className="w-7 h-7 text-[#6B1724]" />
                  Service Overview &amp; Scope
                </h2>
                <div className="w-16 h-1 bg-[#6B1724] mb-6" />
                <div className="space-y-4 text-stone-900 leading-relaxed text-base sm:text-lg font-sans font-normal">
                  {service.whatWeDo.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </section>

              {service.specialtySections?.map((section) => (
                <section
                  key={section.heading}
                  className="bg-white p-6 sm:p-8 border border-stone-300 shadow-sm"
                >
                  <h2 className="font-heading font-bold text-2xl sm:text-3xl text-stone-950 mb-4">
                    {section.heading}
                  </h2>
                  <p className="text-stone-800 leading-relaxed text-base sm:text-lg">
                    {section.body}
                  </p>
                </section>
              ))}

              {/* Step-by-Step Process */}
              <section className="bg-white p-6 sm:p-8 border border-stone-300 shadow-sm rounded-none">
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-stone-950 mb-2">
                  Execution &amp; Implementation Process
                </h2>
                <p className="text-stone-700 text-sm sm:text-base mb-6 font-sans font-medium">
                  The project process covers planning, installation, and applicable safety checks.
                </p>
                <div className="grid grid-cols-1 gap-6">
                  {service.processSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-5 border-l-4 bg-stone-50 border-stone-300 hover:border-[#6B1724] transition-colors"
                      style={{ borderLeftColor: '#6B1724' }}
                    >
                      <h3 className="font-heading font-bold text-base text-stone-950 mb-1.5 tracking-wide">
                        {step.title}
                      </h3>
                      <p className="text-stone-800 text-sm sm:text-base leading-relaxed font-sans font-normal">{step.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Why Choose BolteK */}
              <section className="bg-white p-6 sm:p-8 border border-stone-300 shadow-sm rounded-none">
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-stone-950 mb-4">
                  Project Support
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.whyBoltek.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 bg-stone-50 border border-stone-200">
                      <CheckCircle2 className="w-5 h-5 text-[#6B1724] flex-shrink-0 mt-0.5" />
                      <span className="text-stone-900 text-sm sm:text-base font-sans font-semibold leading-snug">{point}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* FAQ Accordion */}
              <section className="bg-white p-6 sm:p-8 border border-stone-300 shadow-sm rounded-none">
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-stone-950 mb-2">
                  Frequently Asked Questions
                </h2>
                <p className="text-stone-700 text-sm sm:text-base mb-6 font-sans font-medium">
                  Got questions regarding {service.h1}? Find quick answers below.
                </p>
                <div className="space-y-4">
                  {service.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="border border-stone-300 transition-all duration-200"
                      >
                        <button
                          onClick={() => toggleFaq(idx)}
                          className="w-full text-left p-4 sm:p-5 font-sans font-bold text-base sm:text-lg text-stone-950 flex justify-between items-center gap-4 hover:text-[#6B1724] transition-colors"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`w-5 h-5 text-stone-700 transition-transform duration-200 flex-shrink-0 ${
                              isOpen ? 'rotate-180 text-[#6B1724]' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-5 sm:px-5 text-stone-900 text-sm sm:text-base leading-relaxed border-t border-stone-200 pt-3.5 font-sans font-normal">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

            </div>

            {/* Right Column - Sidebar (1 col) */}
            <div className="space-y-8">
              
              {/* Sidebar Quick CTA */}
              <div
                className="p-6 text-white shadow-md relative overflow-hidden"
                style={{ backgroundColor: '#6B1724' }}
              >
                <div className="relative z-10">
                  <h3 className="font-heading font-bold text-xl sm:text-2xl mb-2">
                    Need Custom Guidance?
                  </h3>
                  <p className="text-white text-sm sm:text-base mb-6 leading-relaxed font-sans font-normal">
                    Contact our team in Nepal to discuss a fire safety design or site visit.
                  </p>
                  <a
                    href={`https://wa.me/9779766866032?text=${encodeURIComponent(service.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#6B1724] font-heading font-bold px-4 py-3.5 text-xs sm:text-sm tracking-wider uppercase hover:bg-stone-100 transition-colors shadow"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Direct WhatsApp Chat
                  </a>
                </div>
              </div>

              {/* Industries Served */}
              <div className="bg-white p-6 border border-stone-300 shadow-sm">
                <h3 className="font-heading font-bold text-base text-stone-950 mb-3 flex items-center gap-2 tracking-wide">
                  <Building2 className="w-5 h-5 text-[#6B1724]" />
                  Industries Served
                </h3>
                <div className="w-10 h-1 bg-[#6B1724] mb-4" />
                <ul className="space-y-2.5">
                  {INDUSTRIES_SERVED.map((ind, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-sm sm:text-base text-stone-900 font-sans font-medium">
                      <span className="w-2 h-2 rounded-full bg-[#6B1724] flex-shrink-0" />
                      {ind}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related Services Links */}
              <div className="bg-white p-6 border border-stone-300 shadow-sm">
                <h3 className="font-heading font-bold text-base text-stone-950 mb-3 flex items-center gap-2 tracking-wide">
                  <FileCheck className="w-5 h-5 text-[#6B1724]" />
                  Related Services
                </h3>
                <div className="w-10 h-1 bg-[#6B1724] mb-4" />
                <div className="space-y-3">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/services/${rel.slug}`}
                      className="group flex items-center justify-between p-3.5 border border-stone-200 hover:border-[#6B1724] hover:bg-stone-50 transition-all"
                    >
                      <span className="text-sm font-sans font-bold text-stone-900 group-hover:text-[#6B1724] transition-colors line-clamp-1">
                        {rel.h1}
                      </span>
                      <ArrowRight className="w-4 h-4 text-stone-600 group-hover:text-[#6B1724] transition-colors flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* ── Lifecycle Internal Linking Navigation ── */}
          <section className="mt-16 pt-10 border-t border-stone-300">
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-stone-950 mb-6 text-center">
              Explore Safety Lifecycle Services
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Previous Service */}
              <Link
                href={`/services/${prevService.slug}`}
                className="group p-5 bg-white border border-stone-300 hover:border-[#6B1724] transition-all flex items-center justify-between shadow-sm hover:shadow-md"
              >
                <div>
                  <span className="text-xs uppercase font-sans font-bold text-stone-600 tracking-wider">
                    ← Previous Service
                  </span>
                  <h4 className="font-heading font-bold text-sm sm:text-base text-stone-950 group-hover:text-[#6B1724] transition-colors mt-1 tracking-wide">
                    {prevService.h1}
                  </h4>
                </div>
                <ArrowRight className="w-5 h-5 text-stone-600 group-hover:text-[#6B1724] transition-colors transform rotate-180 flex-shrink-0 ml-4" />
              </Link>

              {/* Next Service */}
              <Link
                href={`/services/${nextService.slug}`}
                className="group p-5 bg-white border border-stone-300 hover:border-[#6B1724] transition-all flex items-center justify-between text-right shadow-sm hover:shadow-md"
              >
                <div className="ml-auto">
                  <span className="text-xs uppercase font-sans font-bold text-stone-600 tracking-wider">
                    Next Service →
                  </span>
                  <h4 className="font-heading font-bold text-sm sm:text-base text-stone-950 group-hover:text-[#6B1724] transition-colors mt-1 tracking-wide">
                    {nextService.h1}
                  </h4>
                </div>
                <ArrowRight className="w-5 h-5 text-stone-600 group-hover:text-[#6B1724] transition-colors flex-shrink-0 ml-4" />
              </Link>

            </div>
          </section>

          <RelatedResources
            context={`${service.slug} ${service.h1} ${service.heroSubtext}`}
            currentKind="service"
          />
        </div>
      </main>

      {/* Floating WhatsApp CTA */}
      <WhatsAppButton service={service.h1} whatsappMessage={service.whatsappMessage} />

      <Footer />
    </div>
  );
}
