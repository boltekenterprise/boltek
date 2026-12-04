import { Suspense } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from "@/lib/firebase";
import ShopPage from "@/admin-pages/ShopPage";
import { Metadata } from "next";

export const revalidate = 60; // ISR: refresh every 1 minute

export const metadata: Metadata = {
  title: 'Fire Fighting Equipment Shop Nepal | Fire Extinguishers & Alarms | BolteK',
  description: 'Buy certified fire fighting equipment in Nepal. Premium fire extinguishers, UL-listed fire doors, smoke detectors, addressable fire alarm panels, and safety gear.',
  keywords: ["boltek", "boltek enterprise", "boltekenterprise", "boltek shop", "buy fire extinguisher nepal", "fire door price nepal", "smoke detector nepal"],
  alternates: { canonical: 'https://boltekenterprise.com.np/shop' },
  openGraph: {
    type: 'website',
    url: 'https://boltekenterprise.com.np/shop',
    title: 'Fire Fighting Equipment Shop Nepal | Fire Extinguishers & Alarms | BolteK',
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
    <Suspense
      fallback={
        <main className="min-h-screen bg-ivory px-4 pt-32 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-3xl font-bold tracking-tight text-burgundy-900 sm:text-4xl lg:text-5xl">
              Fire Safety Equipment Shop
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Browse certified fire protection equipment and safety gear across Nepal.
            </p>
          </div>
        </main>
      }
    >
      <ShopPage initialProducts={products} />
    </Suspense>
  );
}
