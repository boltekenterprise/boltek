import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Trainings from "@/components/Trainings";
import About from "@/components/About";
import GoogleReviews from "@/components/GoogleReviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fire Protection Systems, Installation & Maintenance in Nepal | BolteK",
  description:
    "BolteK Enterprise designs, installs, and maintains fire hydrant, sprinkler, alarm, and suppression systems for buildings across Nepal.",
  alternates: { canonical: "https://boltekenterprise.com.np/" },
  openGraph: {
    type: "website",
    url: "https://boltekenterprise.com.np/",
    title: "Fire Protection Systems, Installation & Maintenance in Nepal | BolteK",
    description:
      "BolteK Enterprise designs, installs, and maintains fire hydrant, sprinkler, alarm, and suppression systems for buildings across Nepal.",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Trainings />
        <About />
        <GoogleReviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
