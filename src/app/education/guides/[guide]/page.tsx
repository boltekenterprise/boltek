import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { GUIDES } from "@/lib/educationData";

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ guide: string }>;
}) {
  const { guide } = await params;
  const item = GUIDES.find((g) => g.slug === guide);
  if (!item) notFound();

  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/education/guides" className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600 mb-6">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Guides</span>
          </Link>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs">
            <span className="text-xs font-semibold text-burgundy-700 bg-burgundy-50 px-2.5 py-1 rounded-full">
              {item.standard}
            </span>
            <h1 className="text-3xl font-bold text-burgundy-900 mt-3">{item.title}</h1>
            <p className="text-base text-gray-700 mt-3">{item.summary}</p>
            <h2 className="text-lg font-bold text-burgundy-900 mt-6 mb-3">Key Steps</h2>
            <ol className="space-y-2.5 list-decimal list-inside text-sm text-gray-700">
              {item.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
