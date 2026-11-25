import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ARTICLES } from "@/lib/educationData";

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ post: string }>;
}) {
  const { post } = await params;
  const item = ARTICLES.find((a) => a.slug === post);
  if (!item) notFound();

  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/education/articles" className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600 mb-6">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Articles</span>
          </Link>
          <article className="bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs">
            <p className="text-xs text-gray-500">{item.date} • {item.readTime}</p>
            <h1 className="text-3xl font-bold text-burgundy-900 mt-2">{item.title}</h1>
            <div className="mt-6 space-y-4 text-gray-700 text-base leading-relaxed">
              {item.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
