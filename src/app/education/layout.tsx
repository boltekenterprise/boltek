import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fire Safety Knowledge Hub Nepal | BolteK",
  description:
    "Explore fire safety articles, a glossary of equipment and code terms, and practical resources for buildings and workplaces in Nepal.",
  alternates: { canonical: "https://boltekenterprise.com.np/blogs" },
  openGraph: {
    type: "website",
    url: "https://boltekenterprise.com.np/blogs",
    title: "Fire Safety Knowledge Hub Nepal | BolteK",
    description:
      "Explore fire safety articles, a glossary of equipment and code terms, and practical resources for buildings and workplaces in Nepal.",
    siteName: "BolteK Enterprise Pvt. Ltd.",
  },
};

export default function EducationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
