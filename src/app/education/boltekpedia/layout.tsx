import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fire Safety Glossary A–Z Nepal | BolteK",
  description:
    "Search Boltekpedia for explanations of fire equipment, building codes, fire protection systems, and safety terms used in Nepal.",
  alternates: { canonical: "https://boltekenterprise.com.np/boltekpedia" },
  openGraph: {
    type: "website",
    url: "https://boltekenterprise.com.np/boltekpedia",
    title: "Fire Safety Glossary A–Z Nepal | BolteK",
    description:
      "Search Boltekpedia for explanations of fire equipment, building codes, fire protection systems, and safety terms used in Nepal.",
    siteName: "BolteK Enterprise Pvt. Ltd.",
  },
};

export default function BoltekpediaLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
