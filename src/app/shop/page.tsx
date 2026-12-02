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
  alternates: { canonical: 'https://boltekenterprise.com/shop' }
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
    <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
      <ShopPage initialProducts={products} />
    </Suspense>
  );
}
