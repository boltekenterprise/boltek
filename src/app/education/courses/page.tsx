import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, ArrowRight, PlayCircle } from "lucide-react";
import { COURSES } from "@/lib/educationData";

export default function CoursesPage() {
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
            Recorded Fire Safety Courses
          </h1>
          <p className="text-gray-600 mb-8">
            Self-paced video courses hosted on our course platform for staff, wardens, and engineers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COURSES.map((course) => (
              <Link
                key={course.slug}
                href={`/education/courses/${course.slug}`}
                className="bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs hover:border-burgundy-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-burgundy-700 mb-3">
                    <span className="bg-burgundy-50 px-2.5 py-1 rounded-full">{course.level}</span>
                    <span className="text-gray-500">{course.duration}</span>
                  </div>
                  <h2 className="text-lg font-bold text-burgundy-900 flex items-start gap-2">
                    <PlayCircle className="w-5 h-5 text-scarlet-500 shrink-0 mt-0.5" />
                    <span>{course.title}</span>
                  </h2>
                  <p className="text-sm text-gray-600 mt-2">{course.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-burgundy-700">
                  View Course <ArrowRight className="w-4 h-4" />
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
