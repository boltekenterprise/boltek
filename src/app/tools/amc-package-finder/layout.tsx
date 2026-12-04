import { createToolMetadata } from "@/lib/toolMetadata";

export const metadata = createToolMetadata({
  title: "Fire Safety AMC Package Finder Nepal | BolteK",
  description: "Find a fire equipment maintenance package based on your building and equipment needs with BolteK's AMC finder.",
  path: "/tools/amc-package-finder",
});

export default function AmcPackageFinderLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
