import { createToolMetadata } from "@/lib/toolMetadata";

export const metadata = createToolMetadata({
  title: "Building Fire System Requirement Checker Nepal | BolteK",
  description: "Check which fire safety systems may be needed for your building based on its height and use in Nepal.",
  path: "/tools/system-requirement-check",
});

export default function SystemRequirementCheckLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
