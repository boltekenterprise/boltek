import { createToolMetadata } from "@/lib/toolMetadata";

export const metadata = createToolMetadata({
  title: "Fire Pump and Tank Sizing Calculator Nepal | BolteK",
  description: "Estimate fire pump capacity and water tank requirements for fire protection projects in Nepal.",
  path: "/tools/pump-tank-sizing",
});

export default function PumpTankSizingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
