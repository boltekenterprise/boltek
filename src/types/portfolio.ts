export interface PortfolioProject {
  id: string;
  category: string;
  type: string;
  image: string;
  images?: string[];
  title: string;
  client: string;
  date: string;
  location?: string;
  status?: string;
  featured?: boolean;
  createdAt?: { seconds: number };
}

export interface PortfolioStats {
  projects: number;
  clients: number;
  trainings: number;
}
