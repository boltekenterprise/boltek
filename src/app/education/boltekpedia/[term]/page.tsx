import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { ENCYCLOPEDIA_TERMS, EncyclopediaTerm } from "@/lib/educationData";
import { db } from "@/lib/firebase";
import { collection, doc, getDoc, getDocs, limit, query, where } from "firebase/firestore";

type BoltekpediaTermPageProps = {
  params: Promise<{ term: string }>;
};

export async function generateMetadata({ params }: BoltekpediaTermPageProps): Promise<Metadata> {
  const { term } = await params;
  const item = ENCYCLOPEDIA_TERMS.find((entry) => entry.slug === term);
  const termName = item?.term || term
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  const title = `${termName} | Fire Safety Glossary | BolteK`;
  const description = item?.summary || `Definition and fire-safety guidance for ${termName}.`;
  const url = `https://boltekenterprise.com.np/boltekpedia/${term}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: "BolteK Enterprise Pvt. Ltd.",
    },
  };
}

export default async function BoltekpediaTermPage({
  params,
}: BoltekpediaTermPageProps) {
  const { term } = await params;

  // Try static first
  let item: EncyclopediaTerm | undefined = ENCYCLOPEDIA_TERMS.find((t) => t.slug === term);

  // If not found in static list, query Firestore
  if (!item) {
    try {
      const snap = await getDoc(doc(db, "boltekpedia", term));
      if (snap.exists()) {
        item = snap.data() as EncyclopediaTerm;
      } else {
        const slugQuery = query(
          collection(db, "boltekpedia"),
          where("slug", "==", term),
          limit(1),
        );
        const slugSnap = await getDocs(slugQuery);
        if (!slugSnap.empty) {
          item = slugSnap.docs[0].data() as EncyclopediaTerm;
        }
      }
    } catch (err) {
      console.error("Error fetching term from Firestore:", err);
    }
  }

  if (!item) notFound();

  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/boltekpedia"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Boltekpedia</span>
          </Link>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-2.5 py-1 rounded-full">
              {item.category}
            </span>
            <h1 className="text-3xl font-bold text-burgundy-900 mt-4">{item.term}</h1>
            <p className="text-base text-gray-700 mt-3 leading-relaxed">{item.summary}</p>
            {item.details && item.details.length > 0 && (
              <ul className="mt-6 space-y-2.5 list-disc list-inside text-sm text-gray-700">
                {item.details.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
