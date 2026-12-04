"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ArrowRight, BookOpen, Loader, Search } from "lucide-react";
import { ARTICLES, estimateReadTime, GUIDES } from "@/lib/educationData";
import { hardcodedBlogs } from "@/lib/hardcodedBlogs";
import RelatedResources from "@/components/RelatedResources";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

interface BlogItem {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  excerpt: string;
  href: string;
  readTime: string;
  searchText: string;
  createdAt?: unknown;
}

function getStringList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
  }
  return typeof value === "string"
    ? value.split(",").map((item) => item.trim()).filter(Boolean)
    : [];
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
    category: post.category,
    tags: post.tags,
    excerpt: post.excerpt,
    href: `/education/blogs/${post.slug}`,
    readTime: estimateReadTime(
      [post.excerpt, ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs])].join(" "),
    ),
    searchText: [
      post.slug,
      post.title,
      post.category,
      post.tags.join(" "),
      post.excerpt,
      ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
    ].join(" ").toLowerCase(),
    createdAt: post.date,
  })),
  ...GUIDES.map((guide) => ({
    slug: guide.slug,
    title: guide.title,
    category: guide.category,
    tags: guide.tags,
    excerpt: guide.summary,
    href: `/education/blogs/${guide.slug}`,
    readTime: estimateReadTime(
      [
        guide.summary,
        ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
        ...guide.steps,
      ].join(" "),
    ),
    searchText: [
      guide.slug,
      guide.title,
      guide.standard,
      guide.category,
      guide.tags.join(" "),
      guide.summary,
      ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
      ...guide.steps,
    ].join(" ").toLowerCase(),
  })),
  ...hardcodedBlogs.map((blog) => ({
    slug: blog.slug,
    title: blog.title,
    category: blog.category,
    tags: [],
    excerpt: blog.excerpt,
    href: `/education/${blog.slug}`,
    readTime: estimateReadTime(`${blog.title} ${blog.excerpt} ${blog.content}`),
    searchText: `${blog.slug} ${blog.title} ${blog.category} ${blog.excerpt} ${blog.content}`.toLowerCase(),
    createdAt: blog.createdAt,
  })),
];

export default function EducationBlogsPage() {
  const [blogs, setBlogs] = useState<BlogItem[]>(staticBlogs);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const bySlug = new Map<string, BlogItem>();
        staticBlogs.forEach((blog) => bySlug.set(blog.slug, blog));

        const snapshot = await getDocs(collection(db, "blogs"));
        snapshot.docs.forEach((blogDoc) => {
          const data = blogDoc.data();
          const slug = typeof data.slug === "string" && data.slug ? data.slug : blogDoc.id;
          const title = typeof data.title === "string" ? data.title : "Untitled blog";
          const category = typeof data.category === "string" && data.category.trim()
            ? data.category.trim()
            : "Uncategorized";
          const excerpt = typeof data.excerpt === "string" ? data.excerpt : "";
          const content = typeof data.content === "string" ? data.content : "";
          const tags = getStringList(data.tags);
          const keywords = getStringList(data.keywords);
          bySlug.set(slug, {
            slug,
            title,
            category,
            tags,
            excerpt,
            href: `/education/${slug}`,
            readTime: estimateReadTime(`${title} ${excerpt} ${content}`),
            searchText: `${slug} ${title} ${category} ${tags.join(" ")} ${keywords.join(" ")} ${excerpt} ${content}`.toLowerCase(),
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

  const categories = Array.from(new Set(blogs.map((blog) => blog.category).filter(Boolean)))
    .sort((first, second) => first.localeCompare(second));
  const categoryFilters = [
    { name: "All categories", value: "all", count: blogs.length },
    ...categories.map((category) => ({
      name: category,
      value: category,
      count: blogs.filter((blog) => blog.category === category).length,
    })),
  ];
  const queryTerms = searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filteredBlogs = blogs.filter((blog) => (
    (selectedCategory === "all" || blog.category === selectedCategory)
    && queryTerms.every((term) => blog.searchText.includes(term))
  ));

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
            Fire Safety Blogs &amp; Guides in Nepal
          </h1>
          <p className="text-gray-600 mb-8">
            Explore in-depth fire safety guides, Nepal Building Code topics, equipment advice, and practical safety articles.
          </p>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8">
            <aside className="h-fit rounded-2xl border border-ivory-300 bg-white p-4 lg:sticky lg:top-28">
              <h2 className="text-base font-bold text-burgundy-900">Categories</h2>
              <nav aria-label="Blog categories" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-col">
                {categoryFilters.map((category) => {
                  const isSelected = selectedCategory === category.value;
                  return (
                    <button
                      key={category.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedCategory(category.value)}
                      className={`inline-flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition ${
                        isSelected
                          ? "bg-burgundy-700 font-semibold text-white"
                          : "text-gray-700 hover:bg-ivory-100 hover:text-burgundy-800"
                      }`}
                    >
                      <span className="min-w-0 truncate">{category.name}</span>
                      <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs ${
                        isSelected ? "bg-white/15 text-white" : "bg-ivory-100 text-gray-600"
                      }`}>
                        {category.count}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            <section aria-label="Fire safety blog posts" className="min-w-0">
              <label className="mb-5 block">
                <span className="mb-1.5 block text-sm font-semibold text-burgundy-900">Search blogs</span>
                <span className="relative block">
                  <Search aria-hidden="true" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Try fire hydrant, AMC, or Kathmandu"
                    className="w-full rounded-xl border border-ivory-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 outline-none transition focus:border-burgundy-500 focus:ring-2 focus:ring-burgundy-100"
                  />
                </span>
              </label>

              {loadError && (
                <p role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  New blogs could not be loaded. Showing the available published content.
                </p>
              )}

              {!loading && (
                <p aria-live="polite" className="mb-4 text-sm text-gray-500">
                  Showing {filteredBlogs.length} of {blogs.length} posts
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
              ) : filteredBlogs.length === 0 ? (
                <div className="rounded-2xl border border-ivory-300 bg-white p-10 text-center">
                  <p className="font-semibold text-burgundy-900">No blogs match your search.</p>
                  <p className="mt-1 text-sm text-gray-600">Try another keyword or choose a different category.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                    }}
                    className="mt-4 text-sm font-semibold text-burgundy-700 underline underline-offset-4 hover:text-scarlet-600"
                  >
                    Clear search and filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {filteredBlogs.map((blog) => (
                    <Link
                      key={blog.slug}
                      href={blog.href}
                      className="bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs hover:border-burgundy-300 hover:shadow-md transition-all flex flex-col"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-gray-500">
                        <span className="font-semibold text-burgundy-700 bg-burgundy-50 px-2.5 py-1 rounded-full">{blog.category}</span>
                        <span>{blog.readTime}</span>
                      </div>
                      <h2 className="text-lg font-bold text-burgundy-900 mt-4">{blog.title}</h2>
                      <p className="text-sm text-gray-600 mt-2 flex-1">{blog.excerpt}</p>
                      {blog.tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {blog.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="rounded-full bg-ivory-100 px-2 py-1 text-[11px] text-gray-600">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      {Boolean(blog.createdAt) && <span className="mt-3 text-xs text-gray-500">{formatDate(blog.createdAt)}</span>}
                      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700">
                        <BookOpen className="w-4 h-4" /> Read blog <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </div>
          <RelatedResources context="fire safety blogs for Nepal" currentKind="blog" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
