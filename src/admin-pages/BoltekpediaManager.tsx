"use client";

import { useState, useEffect, useRef } from "react";
import { db } from "../lib/firebase";
import {
  collection,
  getDocs,
  doc,
  setDoc,
  deleteDoc,
  writeBatch,
} from "firebase/firestore";
import {
  Plus,
  Trash2,
  Edit2,
  Upload,
  Download,
  FileSpreadsheet,
  AlertCircle,
  CheckCircle2,
  Search,
  BookOpen,
} from "lucide-react";
import { ENCYCLOPEDIA_TERMS, EncyclopediaTerm } from "@/lib/educationData";

export default function BoltekpediaManager() {
  const [terms, setTerms] = useState<EncyclopediaTerm[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formData, setFormData] = useState({
    slug: "",
    term: "",
    category: "",
    summary: "",
    details: "",
  });

  useEffect(() => {
    fetchTerms();
  }, []);

  const fetchTerms = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, "boltekpedia"));
      if (!snap.empty) {
        const fetched = snap.docs.map((d) => d.data() as EncyclopediaTerm);
        setTerms(fetched);
      } else {
        // Fallback to static initial list if Firestore is empty
        setTerms(ENCYCLOPEDIA_TERMS);
      }
    } catch (err: any) {
      console.error("Error fetching boltekpedia terms:", err);
      // Fallback
      setTerms(ENCYCLOPEDIA_TERMS);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreate = () => {
    setFormData({ slug: "", term: "", category: "", summary: "", details: "" });
    setEditingSlug(null);
    setIsEditing(true);
  };

  const handleOpenEdit = (item: EncyclopediaTerm) => {
    setFormData({
      slug: item.slug,
      term: item.term,
      category: item.category,
      summary: item.summary,
      details: Array.isArray(item.details) ? item.details.join("\n") : "",
    });
    setEditingSlug(item.slug);
    setIsEditing(true);
  };

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.term.trim()) return;

    const slug = formData.slug.trim() || generateSlug(formData.term);
    const detailsArray = formData.details
      .split("\n")
      .map((d) => d.trim())
      .filter(Boolean);

    const termObj: EncyclopediaTerm = {
      slug,
      term: formData.term.trim(),
      category: formData.category.trim() || "General",
      summary: formData.summary.trim(),
      details: detailsArray,
    };

    try {
      await setDoc(doc(db, "boltekpedia", slug), termObj);
      setMessage({ text: `Term "${termObj.term}" saved successfully!`, type: "success" });
      setIsEditing(false);
      fetchTerms();
    } catch (err: any) {
      console.error("Error saving term:", err);
      setMessage({ text: err.message || "Failed to save term to database.", type: "error" });
    }
  };

  const handleDelete = async (slug: string) => {
    if (!confirm(`Are you sure you want to delete term "${slug}"?`)) return;
    try {
      await deleteDoc(doc(db, "boltekpedia", slug));
      setMessage({ text: "Term deleted.", type: "success" });
      fetchTerms();
    } catch (err: any) {
      console.error("Error deleting term:", err);
      setMessage({ text: err.message || "Failed to delete term.", type: "error" });
    }
  };

  // CSV Template Download
  const downloadTemplate = () => {
    const csvContent =
      "slug,term,category,summary,details\n" +
      'fire-hydrant,Fire Hydrant,Water-Based Systems,"A pressurized water connection point.","Point 1 | Point 2 | Point 3"\n' +
      'pass-technique,PASS Technique,Extinguisher Operation,"The 4-step extinguisher technique: Pull, Aim, Squeeze, Sweep.","Pull safety pin | Aim at base | Squeeze lever | Sweep side to side"';

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "boltekpedia_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // CSV Upload Parser
  const parseCSVLine = (text: string): string[] => {
    const result: string[] = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === '"') {
        if (inQuotes && text[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (c === "," && !inQuotes) {
        result.push(cur.trim());
        cur = "";
      } else {
        cur += c;
      }
    }
    result.push(cur.trim());
    return result;
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const text = event.target?.result as string;
        const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
        if (lines.length < 2) {
          setMessage({ text: "CSV file is empty or missing headers.", type: "error" });
          return;
        }

        const headers = parseCSVLine(lines[0]).map((h) => h.toLowerCase());
        const slugIdx = headers.indexOf("slug");
        const termIdx = headers.indexOf("term");
        const catIdx = headers.indexOf("category");
        const sumIdx = headers.indexOf("summary");
        const detIdx = headers.indexOf("details");

        if (termIdx === -1) {
          setMessage({ text: 'CSV must contain at least a "term" column.', type: "error" });
          return;
        }

        const batch = writeBatch(db);
        let count = 0;

        for (let i = 1; i < lines.length; i++) {
          const row = parseCSVLine(lines[i]);
          const termName = row[termIdx] || "";
          if (!termName) continue;

          const slug = (slugIdx !== -1 && row[slugIdx]) ? row[slugIdx] : generateSlug(termName);
          const category = (catIdx !== -1 && row[catIdx]) ? row[catIdx] : "General";
          const summary = (sumIdx !== -1 && row[sumIdx]) ? row[sumIdx] : "";
          const detailsRaw = (detIdx !== -1 && row[detIdx]) ? row[detIdx] : "";
          const details = detailsRaw.includes("|")
            ? detailsRaw.split("|").map((s) => s.trim()).filter(Boolean)
            : detailsRaw.split(";").map((s) => s.trim()).filter(Boolean);

          const termObj: EncyclopediaTerm = {
            slug,
            term: termName,
            category,
            summary,
            details: details.length > 0 ? details : [summary],
          };

          const docRef = doc(db, "boltekpedia", slug);
          batch.set(docRef, termObj);
          count++;
        }

        await batch.commit();
        setMessage({ text: `Successfully uploaded & synced ${count} terms to database!`, type: "success" });
        fetchTerms();
      } catch (err: any) {
        console.error("Error processing CSV:", err);
        setMessage({ text: err.message || "Failed to process CSV file.", type: "error" });
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  };

  const filteredTerms = terms.filter(
    (t) =>
      t.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Banner & Action Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-flame-700" />
            <h1 className="text-xl font-bold text-gray-900">Boltekpedia Knowledge Base Manager</h1>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Manage terms, categories, and technical explainers appearing at{" "}
            <code className="text-flame-700 font-mono">/education/boltekpedia</code>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={downloadTemplate}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold shadow-xs transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-gray-500" />
            <span>Download CSV Template</span>
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".csv"
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold shadow-xs transition-colors"
          >
            <Upload className="w-3.5 h-3.5 text-emerald-600" />
            <span>Upload CSV</span>
          </button>

          <button
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-flame-700 hover:bg-flame-600 text-white text-xs font-semibold shadow-xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Single Term</span>
          </button>
        </div>
      </div>

      {message && (
        <div
          className={`p-4 rounded-xl border flex items-center justify-between text-xs font-semibold ${
            message.type === "success"
              ? "bg-green-50 text-green-800 border-green-200"
              : "bg-red-50 text-red-800 border-red-200"
          }`}
        >
          <div className="flex items-center gap-2">
            {message.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
          <button onClick={() => setMessage(null)} className="text-gray-400 hover:text-gray-600">
            &times;
          </button>
        </div>
      )}

      {/* Form Modal / Panel */}
      {isEditing && (
        <div className="bg-white rounded-xl border border-flame-200 p-6 shadow-sm">
          <h2 className="text-base font-bold text-gray-900 mb-4">
            {editingSlug ? `Edit Term: ${formData.term}` : "Create New Boltekpedia Term"}
          </h2>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Term Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Fire Hydrant"
                  value={formData.term}
                  onChange={(e) => {
                    const term = e.target.value;
                    setFormData((prev) => ({
                      ...prev,
                      term,
                      slug: editingSlug ? prev.slug : generateSlug(term),
                    }));
                  }}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-flame-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  URL Slug (Auto)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. fire-hydrant"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 font-mono focus:outline-none focus:ring-2 focus:ring-flame-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                  Category
                </label>
                <input
                  type="text"
                  placeholder="e.g. Water-Based Systems"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-flame-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Summary / Short Definition
              </label>
              <textarea
                rows={2}
                placeholder="Brief 1-2 sentence description..."
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-flame-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                Details / Key Technical Bullet Points (one per line)
              </label>
              <textarea
                rows={4}
                placeholder="Bullet point 1&#10;Bullet point 2&#10;Bullet point 3"
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-flame-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold bg-flame-700 hover:bg-flame-600 text-white rounded-lg shadow-xs"
              >
                Save Term
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table & Search */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search terms or categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-flame-500"
            />
          </div>
          <span className="text-xs text-gray-500 font-medium">
            Showing {filteredTerms.length} of {terms.length} terms
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-600 font-bold uppercase border-b border-gray-200">
              <tr>
                <th className="px-4 py-3">Term</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Summary</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTerms.map((t) => (
                <tr key={t.slug} className="hover:bg-gray-50/75 transition-colors">
                  <td className="px-4 py-3 font-bold text-gray-900">{t.term}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-full bg-flame-50 text-flame-800 font-medium text-[11px]">
                      {t.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{t.summary}</td>
                  <td className="px-4 py-3 font-mono text-gray-400 text-[11px]">{t.slug}</td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <button
                      onClick={() => handleOpenEdit(t)}
                      className="p-1.5 text-gray-500 hover:text-flame-700 hover:bg-gray-100 rounded transition-colors mr-1"
                      title="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(t.slug)}
                      className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-gray-100 rounded transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredTerms.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400">
                    No terms found matching your query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
