import { createToolMetadata } from "@/lib/toolMetadata";

export const metadata = createToolMetadata({
  title: "Fire Hydrant System Cost & Flow Estimator Nepal | BolteK",
  description: "Build a preliminary single-floor hydrant estimate for Nepal, including demand flow, pipe routing, pump and tank placement, quantities, and budget. Final design requires engineering review.",
  path: "/tools/hydrant-estimator",
});

export default function HydrantEstimatorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
