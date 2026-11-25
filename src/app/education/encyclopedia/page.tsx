"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { ENCYCLOPEDIA_TERMS } from "@/lib/educationData";

export default function EncyclopediaPage() {
  const [query, setQuery] = useState("");
  const filtered = ENCYCLOPEDIA_TERMS.filter(
    (t) =>
      t.term.toLowerCase().includes(query.toLowerCase()) ||
      t.summary.toLowerCase().includes(query.toLowerCase())
  );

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
            Fire Safety Encyclopedia (A–Z)
          </h1>
          <p className="text-gray-600 mb-6">
            Clear definitions and technical explainers for fire protection terms, equipment, and standards.
          </p>

          <div className="relative max-w-md mb-8">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-ivory-300 bg-white text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((item) => (
              <Link
                key={item.slug}
                href={`/education/encyclopedia/${item.slug}`}
                className="bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs hover:border-burgundy-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                  <h2 className="text-xl font-bold text-burgundy-900 mt-3">{item.term}</h2>
                  <p className="text-sm text-gray-600 mt-2">{item.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700">
                  Read Explainer <ArrowRight className="w-4 h-4" />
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
