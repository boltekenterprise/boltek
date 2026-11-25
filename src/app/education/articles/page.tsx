import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ARTICLES } from "@/lib/educationData";

export default function ArticlesPage() {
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
            Fire Safety Articles
          </h1>
          <p className="text-gray-600 mb-8">
            Insights, tips, and best practices for homes, offices, and industries in Nepal.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTICLES.map((post) => (
              <Link
                key={post.slug}
                href={`/education/articles/${post.slug}`}
                className="bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs hover:border-burgundy-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-gray-500">{post.date} • {post.readTime}</p>
                  <h2 className="text-lg font-bold text-burgundy-900 mt-2">{post.title}</h2>
                  <p className="text-sm text-gray-600 mt-2">{post.excerpt}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700">
                  Read Article <ArrowRight className="w-4 h-4" />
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
