import { collection, getDocs } from 'firebase/firestore';
import type { ServiceLocation } from '@/data/locations.data';
import { db } from '@/lib/firebase';

export interface LocationProject {
  id: string;
  title: string;
  client: string;
  type: string;
  category: string;
  date: string;
  status: string;
  images: string[];
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function asStrings(value: unknown): string[] {
  if (typeof value === 'string') return value.trim() ? [value.trim()] : [];
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
  }
  return [];
}

function includesLocation(text: string, terms: string[]): boolean {
  const normalizedText = text.toLowerCase().replace(/[^a-z0-9]+/g, ' ');
  return terms.some((term) => {
    const normalizedTerm = term.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    return normalizedTerm.length > 0 && ` ${normalizedText} `.includes(` ${normalizedTerm} `);
  });
}

export async function getProjectsByLocation(
  locations: ServiceLocation[],
): Promise<Map<string, LocationProject[]> | null> {
  try {
    const snapshot = await getDocs(collection(db, 'portfolio_projects'));
    const records = snapshot.docs.map((projectDoc) => {
      const data = projectDoc.data();
      const title = asString(data.title);
      const client = asString(data.client);
      const locationText = [
        data.location,
        data.region,
        data.city,
        data.area,
        data.address,
        data.district,
        data.serviceArea,
        data.coverageArea,
      ].flatMap(asStrings).join(' ');
      const images = Array.isArray(data.images)
        ? data.images.filter((image): image is string => typeof image === 'string' && image.length > 0)
        : [];
      const legacyImage = asString(data.image);
      if (images.length === 0 && legacyImage) images.push(legacyImage);
      const status = asString(data.status || data.projectStatus || data.progress)
        || (data.isCurrent === true || data.isOngoing === true ? 'ongoing' : '');

      return {
        locationText: locationText || `${title} ${client}`,
        project: {
          id: projectDoc.id,
          title: title || 'Fire Safety Project',
          client: client || 'Client confidential',
          type: asString(data.type),
          category: asString(data.category),
          date: asString(data.date),
          status,
          images,
        },
      };
    });

    return new Map<string, LocationProject[]>(locations.map((location) => {
      const projects = records
        .filter((record) => includesLocation(record.locationText, location.locationTerms))
        .map((record) => record.project)
        .sort((a, b) => {
          const currentStatuses = ['current', 'active', 'ongoing', 'in progress', 'in-progress'];
          const aCurrent = currentStatuses.includes(a.status.toLowerCase());
          const bCurrent = currentStatuses.includes(b.status.toLowerCase());
          return Number(bCurrent) - Number(aCurrent);
        });
      return [location.slug, projects] as const;
    }));
  } catch (error) {
    console.error('Error fetching regional portfolio projects:', error);
    return null;
  }
}
