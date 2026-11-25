"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  BookOpen,
  FileText,
  PlayCircle,
  Users,
  Compass,
  Download,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

const EDUCATION_SECTIONS = [
  {
    title: "Fire Safety Encyclopedia",
    href: "/education/encyclopedia",
    description: "Fire safety A–Z glossary and clear explainers for equipment, codes, and techniques.",
    icon: BookOpen,
  },
  {
    title: "Articles & Insights",
    href: "/education/articles",
    description: "Practical articles on fire prevention, AMC maintenance, and safety in Nepal.",
    icon: FileText,
  },
  {
    title: "Recorded Courses",
    href: "/education/courses",
    description: "Self-paced video courses on fire awareness, warden duties, and hydrant operations.",
    icon: PlayCircle,
  },
  {
    title: "Workshops & Trainings",
    href: "/education/workshops",
    description: "On-site corporate, industrial, school, and community fire safety trainings.",
    icon: Users,
  },
  {
    title: "How-To Guides & Standards",
    href: "/education/guides",
    description: "Long-form guides on Nepal Building Code, NFPA standards, and running drills.",
    icon: Compass,
  },
  {
    title: "Downloadable Resources",
    href: "/education/resources",
    description: "Free checklists, evacuation templates, and printable safety posters.",
    icon: Download,
  },
];

export default function EducationHubPage() {
  return (
    <div className="min-h-screen bg-ivory-100">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-burgundy-50 border border-burgundy-200 text-burgundy-700 text-xs font-semibold uppercase tracking-wider mb-4">
              <GraduationCap className="w-4 h-4" />
              <span>BolteK Education Hub</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-burgundy-900 tracking-tight">
              Fire Safety Knowledge &amp; Training
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Explore our A–Z encyclopedia, practical articles, recorded courses, on-site workshops,
              compliance guides, and free downloadable resources.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EDUCATION_SECTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs hover:shadow-md hover:border-burgundy-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-burgundy-50 text-burgundy-700 group-hover:bg-burgundy-600 group-hover:text-white transition-colors flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-bold text-burgundy-900 group-hover:text-scarlet-600 transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 group-hover:text-scarlet-600">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
