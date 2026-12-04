import { createToolMetadata } from "@/lib/toolMetadata";

export const metadata = createToolMetadata({
  title: "Fire Evacuation Drill Planner Nepal | BolteK",
  description: "Plan fire evacuation drills, assign wardens, and estimate evacuation timing for your building in Nepal.",
  path: "/tools/drill-planner",
});

export default function DrillPlannerLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
