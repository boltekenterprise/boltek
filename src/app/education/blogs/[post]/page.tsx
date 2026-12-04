import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ARTICLES, GUIDES } from "@/lib/educationData";
import type { Metadata } from "next";

type BlogPageProps = { params: Promise<{ post: string }> };

export function generateStaticParams() {
  return [...ARTICLES, ...GUIDES].map((item) => ({ post: item.slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { post } = await params;
  const article = ARTICLES.find((item) => item.slug === post);
  const guide = GUIDES.find((item) => item.slug === post);
  const content = article || guide;
  const title = content?.title || "Fire Safety Blog | BolteK";
  const description = article?.excerpt || guide?.summary || "Practical fire safety articles and guides for Nepal.";
  const url = `https://boltekenterprise.com.np/education/blogs/${post}`;

  return {
    title: `${title} | BolteK`,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: `${title} | BolteK`, description },
  };
}

export default async function EducationBlogPage({ params }: BlogPageProps) {
  const { post } = await params;
  const article = ARTICLES.find((item) => item.slug === post);
  const guide = GUIDES.find((item) => item.slug === post);
  if (!article && !guide) notFound();

  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/education/blogs" className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600 mb-6">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blogs</span>
          </Link>
          <article className="bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs">
            {article ? (
              <>
                <p className="text-xs text-gray-500">{article.date} · {article.readTime}</p>
                <h1 className="text-3xl font-bold text-burgundy-900 mt-2">{article.title}</h1>
                <div className="mt-6 space-y-4 text-gray-700 text-base leading-relaxed">
                  {article.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </>
            ) : guide ? (
              <>
                <span className="text-xs font-semibold text-burgundy-700 bg-burgundy-50 px-2.5 py-1 rounded-full">{guide.standard}</span>
                <h1 className="text-3xl font-bold text-burgundy-900 mt-4">{guide.title}</h1>
                <p className="text-base text-gray-700 mt-3">{guide.summary}</p>
                <h2 className="text-lg font-bold text-burgundy-900 mt-6 mb-3">Key Steps</h2>
                <ol className="space-y-2.5 list-decimal list-inside text-sm text-gray-700">
                  {guide.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </>
            ) : null}
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
