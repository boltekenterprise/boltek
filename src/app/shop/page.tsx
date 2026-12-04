import { Suspense } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import RelatedResources from '@/components/RelatedResources';
import { db } from '@/lib/firebase';
import ShopPage from '@/admin-pages/ShopPage';

export const revalidate = 60; // ISR: refresh every 1 minute

export const metadata: Metadata = {
  title: 'Fire Fighting Equipment Suppliers in Kathmandu | BolteK Nepal',
  description: 'Browse fire extinguishers, smoke detectors, hose reel boxes, fire-rated doors, and fire blankets. See listed product prices or request a quote from BolteK.',
  keywords: ["boltek", "boltek enterprise", "boltekenterprise", "boltek shop", "buy fire extinguisher nepal", "fire door price nepal", "smoke detector nepal"],
  alternates: { canonical: 'https://boltekenterprise.com.np/shop' },
  openGraph: {
    type: 'website',
    url: 'https://boltekenterprise.com.np/shop',
    title: 'Fire Fighting Equipment Suppliers in Kathmandu | BolteK Nepal',
    description: 'Buy fire fighting equipment in Nepal, including fire extinguishers, fire doors, smoke detectors, alarm panels, and safety gear.',
  },
};

export interface ShopProduct {
  id: string;
  slug?: string;
  sku?: string;
  title: string;
  category: string;
  subcategory?: string;
  price?: string;
  brand?: string;
  image: string;
  details: string;
  keywords?: string;
  publishStatus?: string;
}

async function getProducts(): Promise<ShopProduct[]> {
  try {
    const q = query(collection(db, 'shop_products'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(docSnap => {
      const p = docSnap.data();
      return {
        id: docSnap.id,
        slug: p.slug || '',
        sku: p.sku || '',
        title: p.title || '',
        category: p.category || 'Other',
        subcategory: p.subcategory || '',
        price: p.price || '',
        brand: p.brand || '',
        image: p.image || '',
        details: p.details || '',
        keywords: p.keywords || '',
        publishStatus: p.publishStatus || '',
      };
    });
  } catch (err) {
    console.error("Error fetching products server-side:", err);
    return [];
  }
}

export default async function Page() {
  const products = await getProducts();
  return (
    <div className="min-h-screen bg-ivory-100 flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-burgundy-900 tracking-tight">
              Fire Fighting Equipment Suppliers in Kathmandu &amp; Across Nepal
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Browse fire protection equipment for buildings and facilities across Nepal. Product cards display the listed price when available; otherwise, request a current quote.
            </p>
          </div>

          <section aria-labelledby="product-buying-guides" className="mb-8 rounded-2xl border border-ivory-300 bg-white p-5 shadow-xs sm:p-7">
            <h2 id="product-buying-guides" className="text-xl font-bold text-burgundy-900">
              Fire Fighting Equipment: Product and Price Guides
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-gray-600">
              Compare the live catalog and check each product page for its published specifications. Prices depend on the selected model and scope; a quote is available when a current price is not listed.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[
                {
                  title: 'ABC Fire Extinguisher Nepal',
                  description: 'Compare available dry-powder models, capacities, and listed prices in the extinguisher catalog.',
                },
                {
                  title: 'CO2 Fire Extinguisher Price in Nepal',
                  description: 'CO2 prices vary by cylinder capacity, model, brand, and included accessories. Check the listing or request a current quote.',
                },
                {
                  title: 'Smoke Detector Price in Nepal',
                  description: 'Detector type, conventional or addressable panel compatibility, certification, and quantities affect the equipment and installation quote.',
                },
                {
                  title: 'Fire Hose Reel Box Nepal',
                  description: 'Browse hose reels and hose cabinets, and confirm the required cabinet, hose, and valve configuration for your site.',
                },
                {
                  title: 'Fire Rated Door Nepal',
                  description: 'Check the product listing for tested rating, size, hardware, and available documentation before selecting a fire door.',
                },
                {
                  title: 'Fire Blanket Price in Nepal',
                  description: 'See whether a current blanket price is listed; price and suitability depend on the model, dimensions, and intended use.',
                },
                {
                  title: 'Fire Extinguisher Price in Nepal',
                  description: 'Compare listed prices by extinguisher type and model. Capacity, extinguishing agent, and certification affect the final selection.',
                },
              ].map((guide) => (
                <Link
                  key={guide.title}
                  href="/shop#product-catalog"
                  className="rounded-xl border border-ivory-300 p-4 transition-colors hover:border-burgundy-300 hover:bg-ivory-50"
                >
                  <h3 className="font-bold text-burgundy-900">{guide.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{guide.description}</p>
                  <span className="mt-3 inline-block text-xs font-bold uppercase tracking-wide text-burgundy-700">
                    Browse the catalog →
                  </span>
                </Link>
              ))}
            </div>
          </section>
          <RelatedResources context="fire safety product catalog and equipment buying guide" currentKind="product" />
        </div>

        <div id="product-catalog" className="scroll-mt-24">
          <Suspense
            fallback={
              <div role="status" className="mx-auto max-w-7xl px-4 py-8 text-sm text-gray-600 sm:px-6 lg:px-8">
                Loading marketplace catalog…
              </div>
            }
          >
            <ShopPage initialProducts={products} />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
