import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { RESOURCES } from "@/lib/educationData";

export default function ResourcesPage() {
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
            Downloadable Resources
          </h1>
          <p className="text-gray-600 mb-8">
            Free checklists, evacuation templates, and printable safety posters for your facility.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESOURCES.map((r) => (
              <div key={r.title} className="bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-burgundy-700 bg-burgundy-50 px-2.5 py-1 rounded-full">
                    {r.type}
                  </span>
                  <h2 className="text-lg font-bold text-burgundy-900 mt-3">{r.title}</h2>
                  <p className="text-sm text-gray-600 mt-2">{r.description}</p>
                </div>
                <Link
                  href="/#contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600"
                >
                  <Download className="w-4 h-4" />
                  <span>Request PDF Copy</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
