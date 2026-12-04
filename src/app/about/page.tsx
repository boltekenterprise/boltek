import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About BolteK | Certified Fire Protection Company in Nepal",
  description: "BolteK Enterprise is a leading certified fire protection company in Nepal. We specialize in engineering fire-safe environments compliant with Nepal National Building Code NBC 107 and international NFPA standards.",
  keywords: ["boltek", "boltek enterprise", "boltekenterprise", "about boltek", "fire protection company nepal", "certified fire protection"],
  alternates: {
    canonical: "https://boltekenterprise.com.np/about",
  },
  openGraph: {
    type: "website",
    url: "https://boltekenterprise.com.np/about",
    title: "About BolteK | Fire Protection Company in Nepal",
    description:
      "Learn about BolteK Enterprise, a Nepal fire protection company working on fire-safe buildings and NBC 107 and NFPA-aligned systems.",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 pb-20">
        <h1 className="mx-auto mb-8 max-w-7xl px-6 font-heading text-3xl font-black text-stone-900 sm:px-8 sm:text-4xl lg:px-10">
          About BolteK Enterprise
        </h1>
        <About />
      </main>
      <Footer />
    </div>
  );
}
