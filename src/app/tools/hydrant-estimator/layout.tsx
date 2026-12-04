import { createToolMetadata } from "@/lib/toolMetadata";

export const metadata = createToolMetadata({
  title: "Fire Hydrant System Cost Estimator Nepal | BolteK",
  description: "Prepare a preliminary single-floor fire hydrant supply and installation estimate with pump, pipe route, and budget details.",
  path: "/tools/hydrant-estimator",
});

export default function HydrantEstimatorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
