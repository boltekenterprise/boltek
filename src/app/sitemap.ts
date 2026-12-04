import { MetadataRoute } from 'next';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { SERVICES_DATA } from '@/data/services.data';
import { ARTICLES, GUIDES } from '@/lib/educationData';
import { hardcodedBlogs } from '@/lib/hardcodedBlogs';
import { SERVICE_LOCATIONS } from '@/data/locations.data';
import { getProjectsByLocation } from '@/lib/locationProjects';

export const revalidate = 60; // Cache sitemap for 1 minute

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://boltekenterprise.com.np';

  // Static routes
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/education',
    '/education/boltekpedia',
    '/education/blogs',
    '/education/resources',
    '/tools',
    '/shop',
    '/portfolio',
    '/locations',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const toolRoutes = [
    '/tools/alarm-estimator',
    '/tools/amc-package-finder',
    '/tools/drill-planner',
    '/tools/fire-risk-assessment',
    '/tools/hydrant-estimator',
    '/tools/pump-tank-sizing',
    '/tools/sprinkler-estimator',
    '/tools/system-requirement-check',
    '/tools/training-quote',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const staticEducationBlogRoutes = [
    ...hardcodedBlogs.map((blog) => `/education/${blog.slug}`),
    ...[...ARTICLES, ...GUIDES].map((blog) => `/education/blogs/${blog.slug}`),
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Service Subpage Routes (13 services)
  const serviceRoutes = SERVICES_DATA.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const projectsByLocation = await getProjectsByLocation(SERVICE_LOCATIONS);
  const locationRoutes = SERVICE_LOCATIONS.filter((location) => (
    (projectsByLocation?.get(location.slug)?.length ?? 0) > 0
  )).map((location) => ({
    url: `${baseUrl}/locations/${location.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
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

  const routes = [
    ...staticRoutes,
    ...toolRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...staticEducationBlogRoutes,
    ...blogRoutes,
    ...shopRoutes,
  ];

  return Array.from(new Map(routes.map((route) => [route.url, route])).values());
}
