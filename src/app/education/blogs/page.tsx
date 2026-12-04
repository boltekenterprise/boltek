"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ArrowRight, BookOpen, Loader } from "lucide-react";
import { ARTICLES, GUIDES } from "@/lib/educationData";
import { hardcodedBlogs } from "@/lib/hardcodedBlogs";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

interface BlogItem {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  href: string;
  createdAt?: unknown;
}

function formatDate(value: unknown): string {
  if (!value) return "";
  const timestamp = value as { seconds?: number };
  const date = timestamp.seconds
    ? new Date(timestamp.seconds * 1000)
    : new Date(value as string | number | Date);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

const staticBlogs: BlogItem[] = [
  ...ARTICLES.map((post) => ({
    slug: post.slug,
    title: post.title,
    category: "Article",
    excerpt: post.excerpt,
    href: `/education/blogs/${post.slug}`,
    createdAt: post.date,
  })),
  ...GUIDES.map((guide) => ({
    slug: guide.slug,
    title: guide.title,
    category: "How-To Blog",
    excerpt: guide.summary,
    href: `/education/blogs/${guide.slug}`,
  })),
];

export default function EducationBlogsPage() {
  const [blogs, setBlogs] = useState<BlogItem[]>(staticBlogs);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const bySlug = new Map<string, BlogItem>();
        [...staticBlogs, ...hardcodedBlogs.map((blog) => ({
          slug: blog.slug,
          title: blog.title,
          category: blog.category,
          excerpt: blog.excerpt,
          href: `/education/${blog.slug}`,
          createdAt: blog.createdAt,
        }))].forEach((blog) => bySlug.set(blog.slug, blog));

        const snapshot = await getDocs(collection(db, "blogs"));
        snapshot.docs.forEach((blogDoc) => {
          const data = blogDoc.data();
          const slug = typeof data.slug === "string" && data.slug ? data.slug : blogDoc.id;
          bySlug.set(slug, {
            slug,
            title: typeof data.title === "string" ? data.title : "Untitled blog",
            category: typeof data.category === "string" ? data.category : "Blog",
            excerpt: typeof data.excerpt === "string" ? data.excerpt : "",
            href: `/education/${slug}`,
            createdAt: data.createdAt,
          });
        });

        setBlogs(Array.from(bySlug.values()).sort((first, second) => {
          const dateValue = (value: unknown) => {
            if (!value) return 0;
            const timestamp = value as { seconds?: number };
            const date = timestamp.seconds ? timestamp.seconds * 1000 : new Date(value as string | number | Date).getTime();
            return Number.isNaN(date) ? 0 : date;
          };
          return dateValue(second.createdAt) - dateValue(first.createdAt);
        }));
      } catch (error) {
        console.error("Error loading education blogs:", error);
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/education" className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600 mb-6">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Education Hub</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-burgundy-900 mb-3">Blogs</h1>
          <p className="text-gray-600 mb-8">
            Fire safety insights, practical how-to guides, and expert advice for homes and workplaces.
          </p>
          {loadError && (
            <p role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              New blogs could not be loaded. Showing the available published content.
            </p>
          )}

          {loading ? (
            <div className="flex items-center justify-center p-12 text-gray-500">
              <Loader className="w-5 h-5 animate-spin mr-2" /> Loading blogs…
            </div>
          ) : blogs.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-ivory-300 text-gray-500">
              No blogs published yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <Link
                  key={blog.slug}
                  href={blog.href}
                  className="bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs hover:border-burgundy-300 hover:shadow-md transition-all flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-gray-500">
                    <span className="font-semibold text-burgundy-700 bg-burgundy-50 px-2.5 py-1 rounded-full">{blog.category}</span>
                    {Boolean(blog.createdAt) && <span>{formatDate(blog.createdAt)}</span>}
                  </div>
                  <h2 className="text-lg font-bold text-burgundy-900 mt-4">{blog.title}</h2>
                  <p className="text-sm text-gray-600 mt-2 flex-1">{blog.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700">
                    <BookOpen className="w-4 h-4" /> Read blog <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
