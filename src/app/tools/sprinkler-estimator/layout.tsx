import { createToolMetadata } from "@/lib/toolMetadata";

export const metadata = createToolMetadata({
  title: "Fire Sprinkler System Estimator Nepal | BolteK",
  description: "Estimate fire sprinkler head requirements by building area and hazard category with BolteK's planning tool.",
  path: "/tools/sprinkler-estimator",
});

export default function SprinklerEstimatorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
