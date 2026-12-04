"use client";

import { useEffect, useRef, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { db, storage } from '../lib/firebase';
import { Download, FileText, Loader, Trash2, Upload } from 'lucide-react';

interface EducationResource {
  id: string;
  title: string;
  description: string;
  category: string;
  fileName: string;
  fileUrl: string;
  storagePath: string;
}

async function getEducationResources(): Promise<EducationResource[]> {
  const snap = await getDocs(query(collection(db, 'education_resources'), orderBy('createdAt', 'desc')));
  return snap.docs.map((item) => ({ id: item.id, ...item.data() } as EducationResource));
}

const MAX_FILE_SIZE = 20 * 1024 * 1024;

export default function EducationResourcesManager() {
  const [resources, setResources] = useState<EducationResource[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Checklist');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchResources = async () => {
    try {
      setResources(await getEducationResources());
    } catch (err) {
      console.error('Error fetching education resources:', err);
      setError('Could not load resources. Please refresh and try again.');
    }
  };

  useEffect(() => {
    let active = true;
    getEducationResources()
      .then((items) => {
        if (active) setResources(items);
      })
      .catch((err: unknown) => {
        console.error('Error fetching education resources:', err);
        if (active) setError('Could not load resources. Please refresh and try again.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] || null;
    setError('');
    setSuccess('');
    if (selected && selected.type !== 'application/pdf') {
      setFile(null);
      event.target.value = '';
      setError('Choose a PDF file.');
      return;
    }
    if (selected && selected.size > MAX_FILE_SIZE) {
      setFile(null);
      event.target.value = '';
      setError('PDF files must be 20 MB or smaller.');
      return;
    }
    setFile(selected);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSuccess('');
    if (!title.trim() || !file) {
      setError('Enter a title and select a PDF file.');
      return;
    }

    setUploading(true);
    setProgress(0);
    const safeFileName = file.name.replace(/[^\w.-]/g, '_');
    const storagePath = `education-resources/${Date.now()}_${safeFileName}`;
    const fileRef = ref(storage, storagePath);
    let uploaded = false;

    try {
      const task = uploadBytesResumable(fileRef, file, {
        contentType: 'application/pdf',
        contentDisposition: `attachment; filename="${safeFileName}"`,
      });
      await new Promise<void>((resolve, reject) => {
        task.on(
          'state_changed',
          (snapshot) => setProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)),
          reject,
          () => resolve(),
        );
      });
      uploaded = true;
      const fileUrl = await getDownloadURL(task.snapshot.ref);
      await addDoc(collection(db, 'education_resources'), {
        title: title.trim(),
        description: description.trim(),
        category: category.trim(),
        fileName: file.name,
        fileUrl,
        storagePath,
        createdAt: serverTimestamp(),
      });
      setTitle('');
      setDescription('');
      setCategory('Checklist');
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setSuccess('PDF resource published.');
      await fetchResources();
    } catch (err) {
      console.error('Error uploading education resource:', err);
      if (uploaded) {
        try {
          await deleteObject(fileRef);
        } catch (cleanupError) {
          console.error('Error cleaning up failed education resource upload:', cleanupError);
        }
      }
      setError('Could not publish this resource. Check the file and try again.');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleDelete = async (resource: EducationResource) => {
    if (!confirm(`Delete "${resource.title}" and its PDF permanently?`)) return;
    setError('');
    setSuccess('');
    try {
      await deleteObject(ref(storage, resource.storagePath));
      await deleteDoc(doc(db, 'education_resources', resource.id));
      setResources((current) => current.filter((item) => item.id !== resource.id));
      setSuccess('Resource deleted.');
    } catch (err) {
      console.error('Error deleting education resource:', err);
      setError('Could not delete the resource. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading font-bold text-2xl text-gray-900">Resources &amp; Downloads</h2>
        <p className="text-gray-600 text-sm mt-1">Publish PDF resources for visitors to download from Education.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm space-y-4">
        <h3 className="font-heading font-bold text-lg text-gray-900">Upload a PDF resource</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block text-sm font-medium text-gray-700">
            Title
            <input value={title} onChange={(event) => setTitle(event.target.value)} required className="mt-1 w-full border p-2 rounded" />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Category
            <input value={category} onChange={(event) => setCategory(event.target.value)} className="mt-1 w-full border p-2 rounded" />
          </label>
        </div>
        <label className="block text-sm font-medium text-gray-700">
          Description
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={3} className="mt-1 w-full border p-2 rounded" />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          PDF file (maximum 20 MB)
          <input ref={fileInputRef} type="file" accept="application/pdf,.pdf" onChange={handleFileChange} required className="mt-1 block w-full text-sm" />
        </label>
        {file && <p className="text-sm text-gray-600">{file.name}</p>}
        {uploading && <progress className="w-full" max={100} value={progress} aria-label="PDF upload progress" />}
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {success && <p role="status" className="text-sm text-green-700">{success}</p>}
        <button type="submit" disabled={uploading} className="inline-flex items-center gap-2 px-4 py-2 bg-flame-700 text-white rounded disabled:opacity-50">
          {uploading ? <Loader className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          {uploading ? `Uploading ${progress}%` : 'Publish PDF'}
        </button>
      </form>

      <section className="bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="font-heading font-bold text-lg mb-4 text-gray-900">Published resources</h3>
        {loading ? (
          <div className="py-6 text-center text-gray-500">Loading resources…</div>
        ) : resources.length === 0 ? (
          <div className="py-6 text-center text-gray-500">No PDF resources published yet.</div>
        ) : (
          <div className="space-y-3">
            {resources.map((resource) => (
              <div key={resource.id} className="flex items-center justify-between gap-4 p-3 border rounded">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-5 h-5 text-flame-700 shrink-0" />
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{resource.title}</p>
                    <p className="text-xs text-gray-500 truncate">{resource.category} · {resource.fileName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a href={resource.fileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 px-3 py-1 text-sm text-flame-700 border rounded">
                    <Download className="w-4 h-4" /> View
                  </a>
                  <button type="button" onClick={() => handleDelete(resource)} aria-label={`Delete ${resource.title}`} className="p-2 text-red-700 border border-red-200 rounded">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
