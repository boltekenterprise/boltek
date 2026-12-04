"use client";
import { Phone, Mail, MapPin, ArrowUp, Music2, Play } from 'lucide-react';
import Link from 'next/link';

const footerServices = [
  { label: 'Fire Risk Assessment', href: '/services/fire-safety-audit-risk-assessment' },
  { label: 'Hydrant & Sprinklers', href: '/services/fire-fighting-systems' },
  { label: 'Fire Alarm Systems', href: '/services/fire-detection-alarm-systems' },
  { label: 'Clean Agent Suppression', href: '/services/fire-suppression-systems' },
  { label: 'Fire Doors & Passive', href: '/services/fire-doors-passive-protection' },
  { label: 'Maintenance & AMC', href: '/services/amc-fire-safety-equipment' },
  { label: 'Fire Safety Training', href: '/services/fire-safety-training' },
  { label: 'View All 13 Services →', href: '/services' },
];

const footerCompany = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Portfolio', href: '/portfolio' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Resources & Downloads', href: '/resources' },
  { label: 'Boltekpedia', href: '/boltekpedia' },
  { label: 'Equipment Shop', href: '/shop' },
];

const footerLocations = [
  { label: 'All Locations', href: '/locations' },
  { label: 'Kathmandu Valley', href: '/locations/kathmandu-valley' },
  { label: 'Birgunj', href: '/locations/birgunj' },
  { label: 'Biratnagar', href: '/locations/biratnagar' },
  { label: 'Pokhara', href: '/locations/pokhara' },
  { label: 'Butwal–Bhairahawa', href: '/locations/butwal-bhairahawa' },
];

const footerIndustries = [
  { label: 'Hotels & Hospitality', href: '/portfolio#portfolio-type-hotel' },
  { label: 'Hospitals & Healthcare', href: '/portfolio#portfolio-type-hospital' },
  { label: 'Industrial Buildings', href: '/portfolio#portfolio-type-industrial' },
  { label: 'Commercial Offices', href: '/portfolio#portfolio-type-office' },
  { label: 'Residential Buildings', href: '/portfolio#portfolio-type-residential' },
  { label: 'Educational Institutions', href: '/portfolio#portfolio-type-institutional' },
];

const footerFeaturedServices = [
  { label: 'Fire Risk Assessment', href: '/services/fire-safety-audit-risk-assessment' },
  { label: 'Hydrant & Sprinkler Systems', href: '/services/fire-fighting-systems' },
  { label: 'Fire Alarm Systems', href: '/services/fire-detection-alarm-systems' },
  { label: 'Fire Suppression Systems', href: '/services/fire-suppression-systems' },
  { label: 'Maintenance & AMC', href: '/services/amc-fire-safety-equipment' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-burgundy text-white">

      {/* ── Brand accent bar at top ── */}
      <div className="flex h-1 w-full">
        <div className="flex-1" style={{ background: '#5A121E' }} />
        <div className="flex-1" style={{ background: '#F3EFE6' }} />
        <div className="flex-1" style={{ background: '#111111' }} />
      </div>

      {/* ── Main footer content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Link href="/" aria-label="BolteK Enterprise home" className="inline-flex">
                <img src="/logo.png" alt="BolteK Enterprise Logo" className="h-12 w-auto object-contain brightness-0 invert" />
              </Link>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-sm">
              BolteK Enterprise Pvt. Ltd. provides fire protection systems, safety training, and maintenance services in Nepal.
            </p>

            {/* Contact details */}
            <div className="space-y-2.5 mb-6">
              <a
                href="tel:+9779766866032"
                className="flex items-center gap-2.5 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <Phone className="w-4 h-4 flex-shrink-0" style={{ color: '#FAF9F6' }} />
                +977-9766866032
              </a>
              <a
                href="mailto:boltekenterprise@gmail.com"
                className="flex items-center gap-2.5 text-gray-300 hover:text-white transition-colors text-sm"
              >
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: '#FAF9F6' }} />
                boltekenterprise@gmail.com
              </a>
              <a
                href="https://maps.google.com/?q=Padamsal%2C%20Tarakeshwor-2%2C%20Kathmandu%2C%20Nepal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View BolteK Enterprise address on Google Maps"
                className="flex items-start gap-2.5 text-gray-300 text-sm transition-colors hover:text-white"
              >
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#FAF9F6' }} />
                Padamsal, Tarakeshwor-2, Kathmandu, Nepal
              </a>
            </div>

            {/* Social icons */}
            <div className="flex gap-2">
              {[
                { href: 'https://www.facebook.com/100063646503118', label: 'Facebook', path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
                { href: 'https://www.instagram.com/boltek.enterprise/', label: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 bg-black/20 flex items-center justify-center transition-colors"
                  onMouseEnter={e => { 
                    (e.currentTarget as HTMLElement).style.background = '#FAF9F6'; 
                    const icon = (e.currentTarget as HTMLElement).querySelector('svg');
                    if (icon) icon.style.color = '#6B1724';
                  }}
                  onMouseLeave={e => { 
                    (e.currentTarget as HTMLElement).style.background = 'rgba(0,0,0,0.2)'; 
                    const icon = (e.currentTarget as HTMLElement).querySelector('svg');
                    if (icon) icon.style.color = '#fff';
                  }}
                >
                  <svg className="w-4 h-4 text-white fill-current transition-colors" viewBox="0 0 24 24">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
              <a
                href="https://www.youtube.com/@BolteKEnterprise"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
                className="w-9 h-9 bg-black/20 flex items-center justify-center transition-colors"
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = '#FAF9F6';
                  const icon = (e.currentTarget as HTMLElement).querySelector('svg');
                  if (icon) icon.style.color = '#6B1724';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(0,0,0,0.2)';
                  const icon = (e.currentTarget as HTMLElement).querySelector('svg');
                  if (icon) icon.style.color = '#fff';
                }}
              >
                <Play className="w-4 h-4 text-white fill-current transition-colors" aria-hidden="true" />
              </a>
              <a
                href="https://www.tiktok.com/@boltek.enterprise?lang=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                title="TikTok"
                className="w-9 h-9 bg-black/20 flex items-center justify-center transition-colors"
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = '#FAF9F6';
                  const icon = (e.currentTarget as HTMLElement).querySelector('svg');
                  if (icon) icon.style.color = '#6B1724';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(0,0,0,0.2)';
                  const icon = (e.currentTarget as HTMLElement).querySelector('svg');
                  if (icon) icon.style.color = '#fff';
                }}
              >
                <Music2 className="w-4 h-4 text-white transition-colors" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest mb-4 text-white">
              Services
            </h4>
            <ul className="space-y-2.5">
              {footerServices.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest mb-4 text-white">
              Company
            </h4>
            <ul className="space-y-2.5">
              {footerCompany.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations Column */}
          <nav aria-label="Service locations">
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest mb-4 text-white">
              Locations
            </h4>
            <ul className="space-y-2.5">
              {footerLocations.map((location) => (
                <li key={location.href}>
                  <Link
                    href={location.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors block"
                  >
                    {location.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Industries Column */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest mb-4 text-white">
              Industries
            </h4>
            <ul className="space-y-2.5">
              {footerIndustries.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <nav aria-label="Featured fire safety services" className="mt-12 border-t border-white/10 pt-8">
          <h4 className="mb-4 text-sm font-heading font-bold uppercase tracking-widest text-white">
            Fire Safety Services
          </h4>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {footerFeaturedServices.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="text-sm text-gray-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} BolteK Enterprise Pvt. Ltd. All rights reserved. Registered in Nepal.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-gray-500 text-xs transition-colors hover:text-white">
              boltekenterprise.com.np
            </Link>
            <button
              onClick={scrollTop}
              className="w-8 h-8 flex items-center justify-center transition-colors group"
              style={{ background: '#FAF9F6' }}
              aria-label="Scroll to top"
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#E5E2DA'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#FAF9F6'; }}
            >
              <ArrowUp className="w-4 h-4 text-[#6B1724]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
