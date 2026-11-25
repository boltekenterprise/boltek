import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GUIDES } from "@/lib/educationData";

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/education" className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600 mb-6">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Education Hub</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-burgundy-900 mb-3">
            How-To Guides &amp; Standards Explainers
          </h1>
          <p className="text-gray-600 mb-8">
            Long-form guides covering Nepal Building Code, NFPA standards, and workplace drills.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GUIDES.map((g) => (
              <Link
                key={g.slug}
                href={`/education/guides/${g.slug}`}
                className="bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs hover:border-burgundy-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-burgundy-700 bg-burgundy-50 px-2.5 py-1 rounded-full">
                    {g.standard}
                  </span>
                  <h2 className="text-xl font-bold text-burgundy-900 mt-3">{g.title}</h2>
                  <p className="text-sm text-gray-600 mt-2">{g.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700">
                  Read Guide <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
