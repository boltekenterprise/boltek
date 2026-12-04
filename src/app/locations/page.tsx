import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, MapPin, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SERVICE_LOCATIONS } from '@/data/locations.data';

export const metadata: Metadata = {
  title: 'Fire Safety Service Locations Across Nepal | BolteK',
  description:
    'Explore BolteK fire protection, inspection, extinguisher, and AMC services in Kathmandu Valley, Birgunj, Biratnagar, Pokhara, and Butwal–Bhairahawa.',
  alternates: {
    canonical: 'https://boltekenterprise.com.np/locations',
  },
};

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-burgundy-50 border border-burgundy-200 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-burgundy-700">
              <MapPin className="w-4 h-4" />
              Nepal service coverage
            </div>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-burgundy-900">
              Fire Safety Services by Location
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Find regional fire protection, inspection, extinguisher, training, and
              annual maintenance support for your facility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_LOCATIONS.map((location) => (
              <Link
                key={location.slug}
                href={`/locations/${location.slug}`}
                className="group flex flex-col rounded-2xl border border-ivory-300 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-burgundy-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-burgundy-50 text-burgundy-700">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <ShieldCheck className="h-5 w-5 text-burgundy-300 transition-colors group-hover:text-scarlet-500" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-burgundy-900 group-hover:text-scarlet-600">
                  {location.name}
                </h2>
                <p className="mt-2 flex-grow text-sm leading-relaxed text-gray-600">
                  {location.intro}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-ivory-200 pt-4">
                  <span className="text-sm font-semibold text-burgundy-700">Explore local services</span>
                  <ArrowRight className="h-4 w-4 text-burgundy-700 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
