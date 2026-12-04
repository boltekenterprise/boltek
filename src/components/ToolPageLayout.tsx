"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import RelatedResources from "@/components/RelatedResources";

interface ToolPageLayoutProps {
  title: string;
  subtitle: string;
  badge?: string;
  children: React.ReactNode;
}

export default function ToolPageLayout({
  title,
  subtitle,
  badge = "Fire Safety Tool",
  children,
}: ToolPageLayoutProps) {
  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Tools</span>
          </Link>

          <div className="mb-8">
            <span className="inline-block px-3 py-1 rounded-full bg-burgundy-50 border border-burgundy-200 text-burgundy-700 text-xs font-semibold uppercase tracking-wider mb-3">
              {badge}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-burgundy-900 tracking-tight">
              {title}
            </h1>
            <p className="mt-2 text-base text-gray-600 max-w-2xl">{subtitle}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs">
            {children}
          </div>

          <div className="mt-8 rounded-2xl bg-burgundy-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">Need a professional site review?</h2>
              <p className="text-sm text-ivory-200 mt-1">
                Ask our team to review your building and advise on next steps. Final design and code requirements depend on the site and applicable authority guidance.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-scarlet-500 hover:bg-scarlet-600 text-white text-sm font-semibold transition-colors shrink-0"
            >
              <span>Request Site Inspection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <RelatedResources context={`${title} ${subtitle}`} currentKind="tool" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
