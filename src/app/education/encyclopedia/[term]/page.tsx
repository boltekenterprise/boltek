import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ENCYCLOPEDIA_TERMS } from "@/lib/educationData";

export default async function EncyclopediaTermPage({
  params,
}: {
  params: Promise<{ term: string }>;
}) {
  const { term } = await params;
  const item = ENCYCLOPEDIA_TERMS.find((t) => t.slug === term);
  if (!item) notFound();

  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/education/encyclopedia" className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600 mb-6">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Encyclopedia</span>
          </Link>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs">
            <span className="text-xs font-semibold uppercase tracking-wider text-burgundy-700 bg-burgundy-50 px-2.5 py-1 rounded-full">
              {item.category}
            </span>
            <h1 className="text-3xl font-bold text-burgundy-900 mt-4">{item.term}</h1>
            <p className="text-base text-gray-700 mt-3 leading-relaxed">{item.summary}</p>
            <ul className="mt-6 space-y-2.5 list-disc list-inside text-sm text-gray-700">
              {item.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
