import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fire Safety Calculators & Tools Nepal | BolteK",
  description:
    "Use BolteK's fire safety calculators and planning tools for hydrant systems, fire risks, alarms, sprinklers, and building requirements in Nepal.",
  alternates: { canonical: "https://boltekenterprise.com.np/tools" },
  openGraph: {
    type: "website",
    url: "https://boltekenterprise.com.np/tools",
    title: "Fire Safety Calculators & Tools Nepal | BolteK",
    description:
      "Use BolteK's fire safety calculators and planning tools for hydrant systems, fire risks, alarms, sprinklers, and building requirements in Nepal.",
    siteName: "BolteK Enterprise Pvt. Ltd.",
  },
};

export default function ToolsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
