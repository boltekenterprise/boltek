import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { PortfolioProject, PortfolioStats } from '@/types/portfolio';

export interface PortfolioDataResult {
  projects: PortfolioProject[] | null;
  stats: PortfolioStats | null;
  error: boolean;
}

function stringValue(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export async function getPortfolioData(): Promise<PortfolioDataResult> {
  try {
    const snapshot = await getDocs(collection(db, 'portfolio_projects'));
    const projects = snapshot.docs.map((projectDoc) => {
      const data = projectDoc.data();
      const images = Array.isArray(data.images)
        ? data.images.filter((image): image is string => typeof image === 'string' && image.length > 0)
        : [];
      const createdAtSeconds = data.createdAt?.seconds;

      return {
        id: projectDoc.id,
        category: stringValue(data.category),
        type: stringValue(data.type),
        image: stringValue(data.image),
        images,
        title: stringValue(data.title),
        client: stringValue(data.client),
        date: stringValue(data.date),
        location: stringValue(data.location),
        status: stringValue(data.status),
        featured: data.featured === true,
        createdAt: typeof createdAtSeconds === 'number' ? { seconds: createdAtSeconds } : undefined,
      };
    });

    projects.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));

    const clients = new Set(
      projects.map((project) => project.client.toLowerCase()).filter(Boolean),
    );
    const trainings = projects.filter((project) => project.category.toLowerCase() === 'training').length;

    return {
      projects,
      stats: {
        projects: projects.length,
        clients: clients.size,
        trainings,
      },
      error: false,
    };
  } catch (error) {
    console.error('Error fetching portfolio data:', error);
    return { projects: null, stats: null, error: true };
  }
}
