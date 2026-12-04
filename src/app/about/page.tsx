import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";
import { getPortfolioData } from "@/lib/portfolioData";
import { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About BolteK | Fire Protection Services in Nepal",
  description: "Learn about BolteK Enterprise and its fire protection services in Nepal, including system design and installation developed with reference to NBC 107 and applicable NFPA standards.",
  keywords: ["boltek", "boltek enterprise", "boltekenterprise", "about boltek", "fire protection company nepal", "fire protection engineering nepal"],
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

export default async function AboutPage() {
  const { stats } = await getPortfolioData();

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24 pb-20">
        <h1 className="mx-auto mb-8 max-w-7xl px-6 font-heading text-3xl font-black text-stone-900 sm:px-8 sm:text-4xl lg:px-10">
          About BolteK Enterprise
        </h1>
        <About stats={stats} />
      </main>
      <Footer />
    </div>
  );
}
