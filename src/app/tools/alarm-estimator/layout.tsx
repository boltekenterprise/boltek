import { createToolMetadata } from "@/lib/toolMetadata";

export const metadata = createToolMetadata({
  title: "Fire Alarm System Estimator Nepal | BolteK",
  description: "Estimate fire alarm devices and system requirements for buildings in Nepal with BolteK's preliminary planning tool.",
  path: "/tools/alarm-estimator",
});

export default function AlarmEstimatorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
