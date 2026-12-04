"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search, Loader } from "lucide-react";
import { ENCYCLOPEDIA_TERMS, EncyclopediaTerm } from "@/lib/educationData";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function BoltekpediaPage() {
  const [terms, setTerms] = useState<EncyclopediaTerm[]>(ENCYCLOPEDIA_TERMS);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchFirestoreTerms = async () => {
      try {
        const snap = await getDocs(collection(db, "boltekpedia"));
        if (!snap.empty) {
          const fetched = snap.docs.map((d) => {
            const data = d.data();
            return {
              ...data,
              slug: typeof data.slug === "string" && data.slug.trim() ? data.slug.trim() : d.id,
            } as EncyclopediaTerm;
          });
          // Combine or override static items with Firestore items
          const termMap = new Map<string, EncyclopediaTerm>();
          ENCYCLOPEDIA_TERMS.forEach((t) => termMap.set(t.slug, t));
          fetched.forEach((t) => termMap.set(t.slug, t));
          setTerms(Array.from(termMap.values()));
        }
      } catch (err) {
        console.error("Error loading boltekpedia from Firestore:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFirestoreTerms();
  }, []);

  const filtered = terms.filter(
    (t) =>
      t.term.toLowerCase().includes(query.toLowerCase()) ||
      t.category.toLowerCase().includes(query.toLowerCase()) ||
      t.summary.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Blogs</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-burgundy-900 mb-3">
            Boltekpedia (A–Z)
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

          {loading ? (
            <div className="flex items-center justify-center p-12">
              <Loader className="w-6 h-6 text-burgundy-700 animate-spin mr-2" />
              <span className="text-sm text-gray-500 font-medium">Loading knowledge base...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((item) => (
                <Link
                  key={item.slug}
                  href={`/boltekpedia/${item.slug}`}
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
              {filtered.length === 0 && (
                <div className="col-span-2 p-12 text-center text-gray-400 bg-white rounded-2xl border border-ivory-300">
                  No terms found matching your query.
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
