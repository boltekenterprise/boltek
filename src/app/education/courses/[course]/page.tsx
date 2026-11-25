import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { COURSES } from "@/lib/educationData";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ course: string }>;
}) {
  const { course } = await params;
  const item = COURSES.find((c) => c.slug === course);
  if (!item) notFound();

  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/education/courses" className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600 mb-6">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Courses</span>
          </Link>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-ivory-300 shadow-xs">
            <div className="flex items-center gap-3 text-xs font-semibold text-burgundy-700">
              <span className="bg-burgundy-50 px-2.5 py-1 rounded-full">{item.level}</span>
              <span className="text-gray-500">{item.duration}</span>
            </div>
            <h1 className="text-3xl font-bold text-burgundy-900 mt-3">{item.title}</h1>
            <p className="text-base text-gray-700 mt-3">{item.summary}</p>
            <h2 className="text-lg font-bold text-burgundy-900 mt-6 mb-3">Course Modules</h2>
            <ol className="space-y-2 list-decimal list-inside text-sm text-gray-700">
              {item.modules.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ol>
            <div className="mt-8">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-burgundy-600 hover:bg-burgundy-700 text-white text-sm font-semibold transition-colors"
              >
                <span>Enroll / Request Access</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
