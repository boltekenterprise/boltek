import { createToolMetadata } from "@/lib/toolMetadata";

export const metadata = createToolMetadata({
  title: "Fire Safety Training Quote Calculator Nepal | BolteK",
  description: "Estimate fire safety training duration, group sizes, and service costs for your organisation in Nepal.",
  path: "/tools/training-quote",
});

export default function TrainingQuoteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
