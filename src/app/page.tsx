import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import GoogleReviews from "@/components/GoogleReviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, Calculator, ShoppingBag } from "lucide-react";
import { getPortfolioData } from "@/lib/portfolioData";
import { SERVICES_DATA } from "@/data/services.data";
import type { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Fire Safety Company in Nepal | BolteK Fire Protection",
  description:
    "BolteK is a fire safety solution provider in Nepal for fire safety engineering, fire protection systems, installation, audits, training, and maintenance.",
  alternates: { canonical: "https://boltekenterprise.com.np/" },
  openGraph: {
    type: "website",
    url: "https://boltekenterprise.com.np/",
    title: "Fire Safety Company in Nepal | BolteK Fire Protection",
    description:
      "Fire safety engineering, protection systems, installation, audits, training, and maintenance from BolteK Enterprise across Nepal.",
  },
};

export default async function Home() {
  const { projects, error } = await getPortfolioData();
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://boltekenterprise.com.np/#business",
    name: "BolteK Enterprise Pvt. Ltd.",
    url: "https://boltekenterprise.com.np",
    telephone: "+977-9766866032",
    email: "boltekenterprise@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Padamsal, Tarakeshwor-2",
      addressLocality: "Kathmandu",
      addressCountry: "NP",
    },
    areaServed: [
      { "@type": "Country", name: "Nepal" },
      ...["Kathmandu", "Lalitpur", "Bhaktapur", "Pokhara", "Biratnagar", "Birgunj", "Butwal", "Bhairahawa"].map((name) => ({
        "@type": "City",
        name,
      })),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Fire Safety Engineering and Protection Services",
      itemListElement: SERVICES_DATA.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.h1,
            description: service.metaDescription,
            url: `https://boltekenterprise.com.np/services/${service.slug}`,
          },
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero
            featuredProjects={projects?.filter((project) => project.featured).slice(0, 5) ?? null}
            projectLoadError={error}
          />
          <section
            aria-label="BolteK fire safety overview"
            className="border-b border-ivory-300 bg-white py-5 sm:py-6"
          >
            <p className="mx-auto max-w-5xl px-4 text-center text-sm leading-relaxed text-gray-700 sm:px-6 sm:text-base lg:px-8">
              <strong className="font-semibold text-burgundy-900">
                BolteK is a fire safety solution provider in Nepal.
              </strong>{" "}
              We deliver fire safety engineering and fire protection systems in Nepal for
              commercial buildings, hotels, hydropower projects, and factories.
            </p>
          </section>
          <Services />
          <Portfolio initialProjects={projects ?? undefined} initialLoadError={error} />
          <section
            aria-labelledby="tools-equipment-heading"
            className="py-20 bg-ivory-100 border-y border-ivory-300"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mb-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-burgundy-50 border border-burgundy-200 text-burgundy-700 text-xs font-semibold uppercase tracking-wider mb-3">
                  Plan and equip your building
                </span>
                <h2
                  id="tools-equipment-heading"
                  className="text-3xl sm:text-4xl font-bold text-burgundy-900 tracking-tight"
                >
                  Fire Safety Tools &amp; Equipment
                </h2>
                <p className="mt-3 text-base text-gray-600 leading-relaxed">
                  Use practical planning tools, then browse fire protection products for buildings
                  and facilities across Nepal.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link
                  href="/tools"
                  className="group bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs hover:shadow-md hover:border-burgundy-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-burgundy-50 text-burgundy-700 group-hover:bg-burgundy-600 group-hover:text-white transition-colors flex items-center justify-center mb-5">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-burgundy-900 group-hover:text-scarlet-600 transition-colors">
                      Fire Safety Calculators &amp; Planners
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                      Check fire risks and prepare preliminary system estimates with BolteK&apos;s
                      online planning tools.
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-burgundy-700 group-hover:text-scarlet-600">
                    Explore Fire Safety Tools
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>

                <Link
                  href="/shop"
                  className="group bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs hover:shadow-md hover:border-burgundy-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-burgundy-50 text-burgundy-700 group-hover:bg-burgundy-600 group-hover:text-white transition-colors flex items-center justify-center mb-5">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-burgundy-900 group-hover:text-scarlet-600 transition-colors">
                      Fire-Fighting Equipment Shop
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                      Browse fire extinguishers, alarms, hydrant equipment, fire doors, and other
                      fire protection products. Check listed prices or request a quote.
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-burgundy-700 group-hover:text-scarlet-600">
                    Browse the Equipment Shop
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </div>
            </div>
          </section>
          <GoogleReviews />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
