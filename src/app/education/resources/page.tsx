"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, Download, Loader } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

interface DownloadableResource {
  id: string;
  title: string;
  category: string;
  description: string;
  fileUrl?: string;
  fileName?: string;
}

const REMOVED_RESOURCE_TITLES = new Set([
  "monthly fire extinguisher inspection checklist",
  "office fire evacuation plan template",
  "pass technique safety poster (a3)",
]);

export default function ResourcesPage() {
  const [resources, setResources] = useState<DownloadableResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const snapshot = await getDocs(collection(db, "education_resources"));
        const uploadedResources = snapshot.docs.map((resourceDoc) => {
          const data = resourceDoc.data();
          return {
            id: resourceDoc.id,
            title: typeof data.title === "string" ? data.title : "Untitled resource",
            category: typeof data.category === "string" ? data.category : "Resource",
            description: typeof data.description === "string" ? data.description : "",
            fileUrl: typeof data.fileUrl === "string" ? data.fileUrl : undefined,
            fileName: typeof data.fileName === "string" ? data.fileName : undefined,
          };
        });
        setResources(
          uploadedResources.filter(
            (resource) => !REMOVED_RESOURCE_TITLES.has(resource.title.trim().toLowerCase()),
          ),
        );
      } catch (error) {
        console.error("Error loading education resources:", error);
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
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
          <h1 className="text-3xl sm:text-4xl font-bold text-burgundy-900 mb-3">
            Resources &amp; Downloads
          </h1>
          <p className="text-gray-600 mb-8">
            Browse the fire-safety downloads currently available from BolteK.
          </p>

          {loading && (
            <div className="flex items-center justify-center p-8 text-gray-500">
              <Loader className="w-5 h-5 animate-spin mr-2" /> Loading downloads…
            </div>
          )}
          {loadError && (
            <p role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              Some uploaded downloads could not be loaded. Please try again later.
            </p>
          )}

          {!loading && !loadError && resources.length === 0 && (
            <p role="status" className="rounded-xl border border-ivory-300 bg-white p-6 text-sm text-gray-600">
              No downloadable resources are currently available.
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((resource) => (
              <div key={resource.id} className="bg-white rounded-2xl p-6 border border-ivory-300 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-burgundy-700 bg-burgundy-50 px-2.5 py-1 rounded-full">
                    {resource.category}
                  </span>
                  <h2 className="text-lg font-bold text-burgundy-900 mt-3">{resource.title}</h2>
                  <p className="text-sm text-gray-600 mt-2">{resource.description}</p>
                </div>
                {resource.fileUrl ? (
                  <a
                    href={resource.fileUrl}
                    download={resource.fileName || undefined}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                ) : (
                  <Link
                    href="/#contact"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-burgundy-700 hover:text-scarlet-600"
                  >
                    <Download className="w-4 h-4" />
                    <span>Request PDF Copy</span>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
