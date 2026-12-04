import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ARTICLES, estimateReadTime, GUIDES } from "@/lib/educationData";
import RelatedResources from "@/components/RelatedResources";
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
    keywords: content?.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${title} | BolteK`,
      description,
      publishedTime: article?.date,
      tags: content?.tags,
    },
  };
}

export default async function EducationBlogPage({ params }: BlogPageProps) {
  const { post } = await params;
  const article = ARTICLES.find((item) => item.slug === post);
  const guide = GUIDES.find((item) => item.slug === post);
  const blog = article ?? guide;
  if (!blog) notFound();

  const articleText = article
    ? [article.excerpt, ...article.sections.flatMap((section) => [section.heading, ...section.paragraphs])].join(" ")
    : [
        guide?.summary || "",
        ...(guide?.sections.flatMap((section) => [section.heading, ...section.paragraphs]) || []),
        ...(guide?.steps || []),
      ].join(" ");
  const wordCount = articleText.trim().split(/\s+/).filter(Boolean).length;
  const readTime = estimateReadTime(articleText);
  const canonicalUrl = `https://boltekenterprise.com.np/education/blogs/${post}`;
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: article?.excerpt || guide?.summary,
    datePublished: article?.date,
    articleSection: blog.category,
    keywords: blog.tags,
    wordCount,
    timeRequired: `PT${Math.max(1, Math.ceil(wordCount / 200))}M`,
    author: {
      "@type": "Organization",
      name: "BolteK Enterprise",
    },
    publisher: {
      "@type": "Organization",
      name: "BolteK Enterprise Pvt. Ltd.",
      url: "https://boltekenterprise.com.np",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(blogPostingSchema).replace(/</g, "\\u003c"),
            }}
          />
          <Link href="/education/blogs" className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600 mb-6">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blogs</span>
          </Link>
          <article className="bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs">
            {article ? (
              <>
                <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{readTime}</span>
                </div>
                <h1 className="text-3xl font-bold text-burgundy-900 mt-2">{article.title}</h1>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-burgundy-50 px-3 py-1 text-xs font-semibold text-burgundy-700">
                    {article.category}
                  </span>
                  {article.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-ivory-100 px-3 py-1 text-xs text-gray-600">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-6 border-l-4 border-burgundy-600 pl-4 text-lg leading-relaxed text-gray-700">
                  {article.excerpt}
                </p>
                <div className="mt-8 space-y-8">
                  {article.sections.map((section) => (
                    <section key={section.heading}>
                      <h2 className="text-xl font-bold text-burgundy-900">{section.heading}</h2>
                      <div className="mt-3 space-y-4 text-base leading-relaxed text-gray-700">
                        {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                    </section>
                  ))}
                </div>
                {article.videoId && (
                  <section aria-labelledby="article-video-heading" className="mt-8">
                    <h2 id="article-video-heading" className="text-xl font-bold text-burgundy-900 mb-4">
                      EV Charging Station Fire Safety Video
                    </h2>
                    <div className="relative mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-xl border border-ivory-300 bg-black">
                      <iframe
                        className="absolute inset-0 h-full w-full"
                        src={`https://www.youtube-nocookie.com/embed/${article.videoId}`}
                        title={`${article.title} video`}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  </section>
                )}
              </>
            ) : guide ? (
              <>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-burgundy-50 px-3 py-1 font-semibold text-burgundy-700">{guide.category}</span>
                  <span className="rounded-full bg-ivory-100 px-3 py-1 text-gray-600">{guide.standard}</span>
                  <span className="text-gray-500">{readTime}</span>
                </div>
                <h1 className="text-3xl font-bold text-burgundy-900 mt-4">{guide.title}</h1>
                <p className="text-lg text-gray-700 mt-3 leading-relaxed">{guide.summary}</p>
                <div className="mt-8 space-y-8">
                  {guide.sections.map((section) => (
                    <section key={section.heading}>
                      <h2 className="text-xl font-bold text-burgundy-900">{section.heading}</h2>
                      <div className="mt-3 space-y-4 text-base leading-relaxed text-gray-700">
                        {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                    </section>
                  ))}
                </div>
                <section className="mt-8 rounded-xl border border-ivory-300 bg-ivory-100 p-5">
                  <h2 className="text-lg font-bold text-burgundy-900">Practical checklist</h2>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-gray-700">
                    {guide.steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </section>
                <div className="mt-4 flex flex-wrap gap-2">
                  {guide.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-ivory-100 px-3 py-1 text-xs text-gray-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </>
            ) : null}
          </article>
          <RelatedResources
            context={`${article?.title || guide?.title || ''} ${article?.excerpt || guide?.summary || ''}`}
            currentKind="blog"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
