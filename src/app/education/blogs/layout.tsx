import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fire Safety Blogs and How-To Guides Nepal | BolteK",
  description:
    "Read practical fire safety blogs and how-to guides for buildings, workplaces, and homes in Nepal.",
  alternates: { canonical: "https://boltekenterprise.com.np/education/blogs" },
  openGraph: {
    type: "website",
    url: "https://boltekenterprise.com.np/education/blogs",
    title: "Fire Safety Blogs and How-To Guides Nepal | BolteK",
    description:
      "Read practical fire safety blogs and how-to guides for buildings, workplaces, and homes in Nepal.",
  },
};

export default function EducationBlogsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
