"use client";
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';

interface DropdownItem {
  label: string;
  href: string;
}

interface NavLink {
  label: string;
  href: string;
  items?: DropdownItem[];
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    items: [
      { label: 'All Services', href: '/services' },
      { label: 'Fire Risk Assessment', href: '/services/fire-safety-audit-risk-assessment' },
      { label: 'Hydrant & Sprinklers', href: '/services/fire-fighting-systems' },
      { label: 'Fire Alarm Systems', href: '/services/fire-detection-alarm-systems' },
      { label: 'Clean Agent Suppression', href: '/services/fire-suppression-systems' },
      { label: 'Fire Doors & Passive', href: '/services/fire-doors-passive-protection' },
      { label: 'Maintenance & AMC', href: '/services/amc-fire-safety-equipment' },
      { label: 'Fire Safety Training', href: '/services/fire-safety-training' },
    ],
  },
  {
    label: 'Portfolio',
    href: '/portfolio',
    items: [
      { label: 'All Projects', href: '/portfolio' },
      { label: 'Hotels & Hospitality', href: '/portfolio?industry=hotels' },
      { label: 'Hospitals & Healthcare', href: '/portfolio?industry=hospitals' },
      { label: 'Industrial & Factories', href: '/portfolio?industry=industrial' },
      { label: 'Commercial Offices', href: '/portfolio?industry=commercial' },
      { label: 'Residential Buildings', href: '/portfolio?industry=residential' },
      { label: 'Educational Institutions', href: '/portfolio?industry=education' },
    ],
  },
  {
    label: 'Locations',
    href: '/locations',
    items: [
      { label: 'All Service Locations', href: '/locations' },
      { label: 'Kathmandu Valley', href: '/locations/kathmandu-valley' },
      { label: 'Birgunj', href: '/locations/birgunj' },
      { label: 'Biratnagar', href: '/locations/biratnagar' },
      { label: 'Pokhara', href: '/locations/pokhara' },
      { label: 'Butwal–Bhairahawa', href: '/locations/butwal-bhairahawa' },
    ],
  },
  {
    label: 'Education',
    href: '/education',
    items: [
      { label: 'Boltekpedia (A–Z)', href: '/education/boltekpedia' },
      { label: 'Blogs', href: '/education/blogs' },
      { label: 'Resources & Downloads', href: '/education/resources' },
    ],
  },
  {
    label: 'Tools',
    href: '/tools',
    items: [
      { label: 'All Tools Hub', href: '/tools' },
      { label: 'Fire Hydrant Estimator', href: '/tools/hydrant-estimator' },
      { label: 'Fire Risk Assessment', href: '/tools/fire-risk-assessment' },
    ],
  },
  {
    label: 'Shop',
    href: '/shop',
    items: [
      { label: 'All Products', href: '/shop' },
      { label: 'Fire Extinguishers', href: '/shop?category=Fire%20Extinguishers' },
      { label: 'Fire Alarm & Detection', href: '/shop?category=Fire%20Alarm%20%26%20Detection%20Systems' },
      { label: 'Fire Hydrant Systems', href: '/shop?category=Fire%20Hydrant%20Systems' },
      { label: 'Valves & Controls', href: '/shop?category=Fire%20Fighting%20Valves%20%26%20Controls' },
      { label: 'Pumps & Sprinklers', href: '/shop?category=Fire%20Pumps%20%26%20Sprinkler%20Systems' },
      { label: 'Pipes & Fittings', href: '/shop?category=Pipes%2C%20Fittings%20%26%20Fabrication%20Supplies' },
      { label: 'Fire Suppression', href: '/shop?category=Fire%20Suppression%20Systems' },
      { label: 'Fire Doors & Passive', href: '/shop?category=Fire%20Doors%20%26%20Passive%20Protection' },
      { label: 'Emergency Lighting & Signs', href: '/shop?category=Emergency%20Lighting%20%26%20Safety%20Signs' },
      { label: 'Safety & Rescue Equipment', href: '/shop?category=Fire%20Safety%20%26%20Rescue%20Equipment' },
    ],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    setOpenMobileMenu(null);
    if (href.startsWith('#')) {
      if (pathname !== '/') {
        router.push('/');
        setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      router.push(href);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory border-b border-burgundy/10 shadow-[0_2px_16px_rgba(107,23,36,0.06)] py-2'
          : 'bg-ivory/92 backdrop-blur-sm py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between min-h-[80px]">
          {/* Logo */}
          <button onClick={() => handleNavClick('/')} className="flex items-center gap-2 group z-10">
            <img src="/logo.png" alt="BolteK Enterprise Logo" className="h-20 w-auto object-contain py-1" />
          </button>

          {/* Desktop links with dropdowns */}
          <div className="hidden md:flex items-center gap-7 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full justify-center pointer-events-none z-0">
            <div className="flex items-center gap-7 pointer-events-auto">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
                return (
                  <div key={link.href} className="relative group">
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className={`nav-link-underline inline-flex items-center gap-1 text-xs font-bold font-heading tracking-wider uppercase transition-colors py-2 ${
                        isActive ? 'text-[#6B1724] active' : 'text-[#111111] hover:text-[#6B1724]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {link.items && <ChevronDown className="w-3.5 h-3.5 opacity-70 group-hover:rotate-180 transition-transform duration-200" />}
                    </button>

                    {link.items && (
                      <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                        <div className="w-60 bg-white rounded-xl border border-ivory-300 shadow-lg py-2 max-h-96 overflow-y-auto">
                          {link.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="block px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-burgundy-50 hover:text-burgundy-700 transition-colors"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-burgundy hover:text-burgundy/80 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-[80vh] opacity-100 overflow-y-auto' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-ivory border-t border-burgundy/10 px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => {
            const isExpanded = openMobileMenu === link.label;
            return (
              <div key={link.href} className="flex flex-col">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className={`flex-1 text-left px-4 py-3 text-xs font-bold font-heading tracking-wider uppercase transition-colors ${
                      pathname === link.href
                        ? 'bg-burgundy/10 text-burgundy'
                        : 'text-[#111111] hover:bg-burgundy/5 hover:text-burgundy'
                    }`}
                  >
                    {link.label}
                  </button>
                  {link.items && (
                    <button
                      onClick={() => setOpenMobileMenu(isExpanded ? null : link.label)}
                      className="p-3 text-burgundy"
                      aria-label={`Expand ${link.label} menu`}
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>

                {link.items && isExpanded && (
                  <div className="pl-6 pb-2 flex flex-col gap-1">
                    {link.items.map((item) => (
                      <button
                        key={item.href}
                        onClick={() => handleNavClick(item.href)}
                        className="text-left px-3 py-2 text-xs font-medium text-gray-700 hover:text-burgundy transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
