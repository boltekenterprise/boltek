import { MetadataRoute } from 'next';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { SERVICES_DATA } from '@/data/services.data';

export const revalidate = 60; // Cache sitemap for 1 minute

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://boltekenterprise.com.np';

  // Static routes
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/education',
    '/shop',
    '/portfolio',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Service Subpage Routes (13 services)
  const serviceRoutes = SERVICES_DATA.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Dynamic Blog Routes
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const snap = await getDocs(collection(db, 'blogs'));
    blogRoutes = snap.docs.map((doc) => {
      const data = doc.data();
      const slug = data.slug || doc.id;
      return {
        url: `${baseUrl}/education/${slug}`,
        lastModified: data.createdAt ? new Date(data.createdAt.seconds * 1000) : new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      };
    });
  } catch (err) {
    console.error('Error generating blog sitemap paths:', err);
  }

  // Dynamic Shop Routes
  let shopRoutes: MetadataRoute.Sitemap = [];
  try {
    const snap = await getDocs(collection(db, 'shop_products'));
    shopRoutes = snap.docs.map((doc) => ({
      url: `${baseUrl}/shop/${doc.id}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));
  } catch (err) {
    console.error('Error generating shop sitemap paths:', err);
  }

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes, ...shopRoutes];
}
