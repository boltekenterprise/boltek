import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fire Safety Resources and PDF Downloads Nepal | BolteK",
  description:
    "Browse and download fire safety checklists, evacuation templates, and PDF resources for buildings in Nepal.",
  alternates: { canonical: "https://boltekenterprise.com.np/education/resources" },
  openGraph: {
    type: "website",
    url: "https://boltekenterprise.com.np/education/resources",
    title: "Fire Safety Resources and PDF Downloads Nepal | BolteK",
    description:
      "Browse and download fire safety checklists, evacuation templates, and PDF resources for buildings in Nepal.",
  },
};

export default function EducationResourcesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
