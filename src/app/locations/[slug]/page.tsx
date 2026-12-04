import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { getServiceLocationBySlug, SERVICE_LOCATIONS } from '@/data/locations.data';
import { getProjectsByLocation } from '@/lib/locationProjects';

export const revalidate = 300;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICE_LOCATIONS.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getServiceLocationBySlug(slug);
  if (!location) return { title: 'Location Not Found | BolteK Enterprise' };

  const projectsByLocation = await getProjectsByLocation([location]);
  const hasProjectEvidence = Boolean(projectsByLocation?.get(location.slug)?.length);
  const canonicalUrl = `https://boltekenterprise.com.np/locations/${location.slug}`;
  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: { canonical: canonicalUrl },
    robots: { index: hasProjectEvidence, follow: true },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: location.metaTitle,
      description: location.metaDescription,
      siteName: 'BolteK Enterprise Pvt. Ltd.',
    },
  };
}

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params;
  const location = getServiceLocationBySlug(slug);
  if (!location) notFound();

  const projectsByLocation = await getProjectsByLocation([location]);
  const projects = projectsByLocation?.get(location.slug) ?? null;
  const facilityTypes = Array.from(new Set(
    (projects || []).map((project) => project.type).filter(Boolean),
  ));
  const phoneMessage = `Hello BolteK, I need fire safety services in ${location.name}.`;
  const canonicalUrl = `https://boltekenterprise.com.np/locations/${location.slug}`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Fire Protection Services in ${location.name}`,
    description: location.metaDescription,
    provider: {
      '@type': 'Organization',
      name: 'BolteK Enterprise Pvt. Ltd.',
      url: 'https://boltekenterprise.com.np',
      telephone: '+977-9766866032',
    },
    areaServed: location.localities.map((locality) => ({
      '@type': 'Place',
      name: locality,
    })),
    url: canonicalUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <div className="min-h-screen bg-ivory flex flex-col">
        <Navbar />
        <main className="flex-grow pt-24 pb-20">
          <section className="relative overflow-hidden bg-burgundy-900 py-14 text-white sm:py-20">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-scarlet-500/10 blur-3xl" />
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <Link href="/locations" className="inline-flex items-center gap-2 text-sm text-ivory-200 hover:text-white">
                <ArrowLeft className="h-4 w-4" />
                All service locations
              </Link>
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                <MapPin className="h-4 w-4" />
                {location.localities.join(' · ')}
              </div>
              <h1 className="mt-4 max-w-4xl text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                {location.title}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-ivory-100 sm:text-lg">
                {location.intro}
              </p>
              <a
                href={`https://wa.me/9779766866032?text=${encodeURIComponent(phoneMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-scarlet-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-scarlet-600"
              >
                Request a local site assessment
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </section>

          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
              <div className="space-y-10 lg:col-span-2">
                <section>
                  <div className="flex items-center gap-3">
                    <Building2 className="h-6 w-6 text-burgundy-700" />
                    <h2 className="text-2xl font-bold text-burgundy-900">
                      Facilities and local fire risks
                    </h2>
                  </div>
                  <p className="mt-4 leading-relaxed text-gray-700">{location.areaDescription}</p>
                  <h3 className="mt-6 font-bold text-burgundy-900">Facility types we support</h3>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {(facilityTypes.length > 0 ? facilityTypes : location.facilityTypes).map((type) => (
                      <div key={type} className="flex items-center gap-2 rounded-lg border border-ivory-300 bg-white p-3 text-sm font-medium text-gray-800">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-scarlet-500" />
                        {type}
                      </div>
                    ))}
                  </div>
                  {facilityTypes.length === 0 && (
                    <p className="mt-3 text-xs leading-relaxed text-gray-500">
                      These are facility categories we support in this service area. Project examples below are drawn from portfolio records that identify this location.
                    </p>
                  )}
                </section>

                <section className="rounded-2xl border border-ivory-300 bg-white p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-6 w-6 text-burgundy-700" />
                    <h2 className="text-2xl font-bold text-burgundy-900">
                      Regional fire safety priorities
                    </h2>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {location.priorities.map((priority) => (
                      <li key={priority} className="flex items-start gap-3 text-sm leading-relaxed text-gray-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-scarlet-500" />
                        {priority}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {[
                      'Fire risk assessment',
                      'Hydrant & sprinkler systems',
                      'Fire alarms',
                      'Extinguisher refilling',
                      'AMC & maintenance',
                      'Fire safety training',
                    ].map((service) => (
                      <span key={service} className="rounded-full bg-ivory-100 px-3 py-1.5 text-xs font-semibold text-burgundy-800">
                        {service}
                      </span>
                    ))}
                  </div>
                </section>

                <section>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-burgundy-900">
                        Project records in {location.name}
                      </h2>
                      <p className="mt-1 text-sm text-gray-600">
                        Regional examples from BolteK&apos;s portfolio database.
                      </p>
                    </div>
                    <Link href="/portfolio" className="text-sm font-semibold text-burgundy-700 hover:text-scarlet-600">
                      View all portfolio projects →
                    </Link>
                  </div>

                  {projects === null ? (
                    <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                      Regional project records are temporarily unavailable. Please visit the portfolio or contact BolteK for project information.
                    </p>
                  ) : projects.length === 0 ? (
                    <p className="mt-5 rounded-xl border border-ivory-300 bg-white p-5 text-sm leading-relaxed text-gray-700">
                      No project records currently identify this service area. Contact us for local references and site-specific project details.
                    </p>
                  ) : (
                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {projects.map((project) => {
                        const status = project.status.toLowerCase();
                        const isCurrent = ['current', 'active', 'ongoing', 'in progress', 'in-progress'].includes(status);
                        const isCompleted = ['completed', 'complete', 'closed', 'finished'].includes(status);
                        return (
                          <article key={project.id} className="overflow-hidden rounded-xl border border-ivory-300 bg-white">
                            {project.images[0] ? (
                              <img
                                src={project.images[0]}
                                alt={project.title}
                                loading="lazy"
                                className="h-48 w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-48 items-center justify-center bg-burgundy-900 text-ivory-200">
                                <ShieldCheck className="h-9 w-9" />
                              </div>
                            )}
                            <div className="p-5">
                              <div className="flex flex-wrap gap-2">
                                {project.type && (
                                  <span className="rounded-full bg-burgundy-50 px-2.5 py-1 text-xs font-semibold text-burgundy-800">
                                    {project.type}
                                  </span>
                                )}
                                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${isCurrent ? 'bg-emerald-50 text-emerald-800' : 'bg-ivory-100 text-gray-700'}`}>
                                  {isCurrent ? 'Current project' : isCompleted ? 'Completed' : 'Portfolio record'}
                                </span>
                              </div>
                              <h3 className="mt-3 font-bold text-burgundy-900">{project.title}</h3>
                              <p className="mt-1 text-sm text-gray-700">{project.client}</p>
                              {project.date && <p className="mt-2 text-xs text-gray-500">{project.date}</p>}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </section>
              </div>

              <aside className="space-y-6">
                <div className="rounded-2xl bg-burgundy-900 p-6 text-white">
                  <h2 className="text-xl font-bold">Plan fire safety for your facility</h2>
                  <p className="mt-3 text-sm leading-relaxed text-ivory-100">
                    Request an assessment for your building, equipment, and operating risks in {location.name}.
                  </p>
                  <a
                    href={`https://wa.me/9779766866032?text=${encodeURIComponent(phoneMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-white px-4 py-3 text-sm font-bold text-burgundy-900 hover:bg-ivory-100"
                  >
                    Contact BolteK
                  </a>
                </div>
                <div className="rounded-2xl border border-ivory-300 bg-white p-6">
                  <h2 className="font-bold text-burgundy-900">Other service locations</h2>
                  <ul className="mt-3 space-y-2">
                    {SERVICE_LOCATIONS.filter((other) => other.slug !== location.slug).map((other) => (
                      <li key={other.slug}>
                        <Link href={`/locations/${other.slug}`} className="flex items-center justify-between text-sm text-gray-700 hover:text-burgundy-700">
                          {other.name}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </main>
        <Footer />
        <WhatsAppButton service={`Fire Safety Services in ${location.name}`} whatsappMessage={phoneMessage} />
      </div>
    </>
  );
}
