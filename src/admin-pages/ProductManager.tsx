"use client";
import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import * as XLSX from 'xlsx';
import { db, storage } from '../lib/firebase';
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { ref, uploadBytesResumable, uploadBytes, getDownloadURL } from 'firebase/storage';
import { extractExcelImages } from '../lib/excelImageExtractor';
import {
  Plus,
  Trash2,
  Loader,
  Image as ImageIcon,
  Link as LinkIcon,
  ShoppingBag,
  Edit,
  Check,
  Upload,
  Download,
  FileSpreadsheet,
  AlertCircle,
  CheckCircle2,
  FolderEdit,
} from 'lucide-react';
import { MAIN_CATEGORY_NAMES, getSubcategoriesFor, slugifyProduct } from '../lib/shopCategories';

interface Product {
  id: string;
  slug?: string;
  sku?: string;
  title: string;
  category: string;
  subcategory?: string;
  price?: string;
  brand?: string;
  image: string;
  details: string;
  specs: string;
  howToUse: string;
  essay: string;
  keywords?: string;
  publishStatus?: string;
  createdAt?: unknown;
}

const DEFAULT_CATEGORIES = MAIN_CATEGORY_NAMES;

const EXCEL_HEADERS = [
  'SKU',
  'Product Title *',
  'Category *',
  'Sub-category',
  'MRP (NPR)',
  'Brand',
  'Image File Name',
  'Product Details / Brief Overview *',
  'Product Specifications (one per line)',
  'How To Use Instructions (SEO)',
  'Detailed Essay / Full Guide (up to 1800 words)',
  'Keywords (SEO)',
  'Publish Status',
];

const SKIP_SHEETS = new Set([
  'check before publishing',
  'internal price build',
  'assumptions',
]);

const DEFAULT_PLACEHOLDER_IMG =
  'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=400';

function sanitizeCell(val: unknown): string {
  if (val === null || val === undefined) return '';
  const str = String(val).trim();
  if (str.toLowerCase() === 'nan' || str.toLowerCase() === 'undefined') return '';
  return str;
}

function sanitizeSheetName(name: string): string {
  // Excel sheet names max 31 chars and cannot contain : \ / ? * [ ]
  return (name || 'Other').replace(/[:\\/?*\[\]]/g, '-').slice(0, 31);
}

export default function ProductManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [excelBusy, setExcelBusy] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [imageMode, setImageMode] = useState<'upload' | 'url'>('upload');
  const [editingId, setEditingId] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [overrideMode, setOverrideMode] = useState<'merge' | 'replace_all'>('merge');
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [renameCategoryValue, setRenameCategoryValue] = useState('');
  const [showRenameCategory, setShowRenameCategory] = useState(false);

  const excelInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    sku: '',
    title: '',
    category: DEFAULT_CATEGORIES[0],
    subcategory: '',
    price: '',
    brand: '',
    details: '',
    specs: '',
    howToUse: '',
    essay: '',
    keywords: '',
    publishStatus: 'Ready',
    imageFile: null as File | null,
    imageUrl: '',
  });

  const allCategories = useMemo(() => {
    const set = new Set<string>(DEFAULT_CATEGORIES);
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [products]);

  const fetchProducts = useCallback(async () => {
    try {
      const q = query(collection(db, 'shop_products'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(
        (docSnap) =>
          ({
            id: docSnap.id,
            ...docSnap.data(),
          } as Product)
      );
      setProducts(data);
    } catch (err) {
      console.error('Error fetching shop products:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setForm({ ...form, imageFile: e.target.files[0] });
    }
  };

  const resetForm = () => {
    setForm({
      sku: '',
      title: '',
      category: DEFAULT_CATEGORIES[0],
      subcategory: '',
      price: '',
      brand: '',
      details: '',
      specs: '',
      howToUse: '',
      essay: '',
      keywords: '',
      publishStatus: 'Ready',
      imageFile: null,
      imageUrl: '',
    });
    setEditingId(null);
    setUploadProgress(0);
  };

  const handleEdit = useCallback((product: Product) => {
    setForm({
      sku: product.sku || '',
      title: product.title,
      category: product.category,
      subcategory: product.subcategory || '',
      price: product.price || '',
      brand: product.brand || '',
      details: product.details || '',
      specs: product.specs || '',
      howToUse: product.howToUse || '',
      essay: product.essay || '',
      keywords: product.keywords || '',
      publishStatus: product.publishStatus || 'Ready',
      imageFile: null,
      imageUrl: product.image || '',
    });
    setImageMode('url');
    setEditingId(product.id);
    setShowForm(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title || !form.category || !form.details) {
      alert('Please fill in required fields (Title, Category, Details)');
      return;
    }

    let finalImageUrl = form.imageUrl;

    try {
      setUploading(true);

      if (imageMode === 'upload' && form.imageFile) {
        const origFile = form.imageFile as File;
        let fileToUpload = origFile;
        try {
          const mod = await import('../lib/imageCompress');
          fileToUpload = await mod.compressImage(origFile, 0.7, 1200);
        } catch (err) {
          console.warn('Image compression failed, uploading original', err);
        }
        const fileRef = ref(storage, `products/${Date.now()}_${fileToUpload.name}`);
        const uploadTask = uploadBytesResumable(fileRef, fileToUpload);

        finalImageUrl = await new Promise<string>((resolve, reject) => {
          uploadTask.on(
            'state_changed',
            (snapshot) => {
              const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              setUploadProgress(Math.round(progress));
            },
            (error) => reject(error),
            async () => {
              const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
              resolve(downloadUrl);
            }
          );
        });
      }

      if (!finalImageUrl) {
        finalImageUrl = DEFAULT_PLACEHOLDER_IMG;
      }

      const productData = {
        sku: form.sku.trim(),
        slug: slugifyProduct(form.title),
        title: form.title.trim(),
        category: form.category.trim(),
        subcategory: form.subcategory.trim(),
        price: form.price.trim(),
        brand: form.brand.trim(),
        details: form.details.trim(),
        specs: form.specs.trim(),
        howToUse: form.howToUse.trim(),
        essay: form.essay.trim(),
        keywords: form.keywords.trim(),
        publishStatus: form.publishStatus.trim() || 'Ready',
        image: finalImageUrl,
        updatedAt: serverTimestamp(),
      };

      if (editingId) {
        await updateDoc(doc(db, 'shop_products', editingId), productData);
        setStatusMessage({ text: `Updated "${productData.title}".`, type: 'success' });
      } else {
        await addDoc(collection(db, 'shop_products'), {
          ...productData,
          createdAt: serverTimestamp(),
        });
        setStatusMessage({ text: `Added "${productData.title}".`, type: 'success' });
      }

      resetForm();
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      console.error('Error saving product:', err);
      alert('Failed to save product. Please check your Firestore rules and Firebase Storage settings.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = useCallback(
    async (id: string) => {
      if (!window.confirm('Are you sure you want to delete this product?')) return;

      try {
        setLoading(true);
        await deleteDoc(doc(db, 'shop_products', id));
        fetchProducts();
      } catch (err) {
        console.error('Error deleting product:', err);
        alert('Failed to delete product.');
      } finally {
        setLoading(false);
      }
    },
    [fetchProducts]
  );

  // Quick inline category update for a single product
  const handleQuickCategoryChange = useCallback(
    async (productId: string, newCategory: string) => {
      try {
        await updateDoc(doc(db, 'shop_products', productId), {
          category: newCategory,
          updatedAt: serverTimestamp(),
        });
        setProducts((prev) =>
          prev.map((p) => (p.id === productId ? { ...p, category: newCategory } : p))
        );
        setStatusMessage({ text: `Moved product to "${newCategory}".`, type: 'success' });
      } catch (err) {
        console.error('Error updating category:', err);
        setStatusMessage({ text: 'Failed to update category.', type: 'error' });
      }
    },
    []
  );

  // Bulk rename an entire category in Firestore
  const handleRenameCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetName = renameCategoryValue.trim();
    if (!targetName || selectedCategory === 'All' || targetName === selectedCategory) return;

    const matching = products.filter((p) => p.category === selectedCategory);
    if (matching.length === 0) return;

    try {
      setExcelBusy(true);
      for (let i = 0; i < matching.length; i += 400) {
        const batch = writeBatch(db);
        matching.slice(i, i + 400).forEach((p) => {
          batch.update(doc(db, 'shop_products', p.id), {
            category: targetName,
            updatedAt: serverTimestamp(),
          });
        });
        await batch.commit();
      }
      setStatusMessage({
        text: `Renamed category "${selectedCategory}" → "${targetName}" (${matching.length} products).`,
        type: 'success',
      });
      setSelectedCategory(targetName);
      setRenameCategoryValue('');
      setShowRenameCategory(false);
      fetchProducts();
    } catch (err) {
      console.error('Error renaming category:', err);
      setStatusMessage({ text: 'Failed to rename category.', type: 'error' });
    } finally {
      setExcelBusy(false);
    }
  };

  // Download Sample Multi-Sheet Excel
  const handleDownloadSampleExcel = () => {
    const wb = XLSX.utils.book_new();
    DEFAULT_CATEGORIES.forEach((cat, idx) => {
      const subs = getSubcategoriesFor(cat);
      const sampleRow = [
        `BLT-SAMPLE-${String(idx + 1).padStart(2, '0')}`,
        `Sample ${cat} Product`,
        cat,
        subs[0] || '',
        'Price on request',
        'BolteK',
        `BLT-SAMPLE-${String(idx + 1).padStart(2, '0')}.jpg`,
        `Brief overview for Sample ${cat} Product.`,
        'Spec 1: Value\nSpec 2: Value',
        '1. Follow standard operating procedure.\n2. Inspect monthly.',
        '',
        `${cat.toLowerCase()}, fire safety nepal, boltek`,
        'Ready',
      ];
      const ws = XLSX.utils.aoa_to_sheet([EXCEL_HEADERS, sampleRow]);
      XLSX.utils.book_append_sheet(wb, ws, sanitizeSheetName(cat));
    });
    XLSX.writeFile(wb, 'boltek_products_sample.xlsx');
  };

  // Download Current Firestore Catalog as Multi-Sheet Excel (1 sheet per category)
  const handleDownloadCurrentExcel = () => {
    if (products.length === 0) {
      setStatusMessage({ text: 'No products in database to export yet.', type: 'error' });
      return;
    }

    const wb = XLSX.utils.book_new();
    const grouped = new Map<string, Product[]>();
    products.forEach((p) => {
      const cat = p.category || 'Other';
      if (!grouped.has(cat)) grouped.set(cat, []);
      grouped.get(cat)!.push(p);
    });

    grouped.forEach((items, cat) => {
      const rows = items.map((p) => [
        p.sku || '',
        p.title || '',
        p.category || cat,
        p.subcategory || '',
        p.price || '',
        p.brand || '',
        p.image || '',
        p.details || '',
        p.specs || '',
        p.howToUse || '',
        p.essay || '',
        p.keywords || '',
        p.publishStatus || 'Ready',
      ]);
      const ws = XLSX.utils.aoa_to_sheet([EXCEL_HEADERS, ...rows]);
      XLSX.utils.book_append_sheet(wb, ws, sanitizeSheetName(cat));
    });

    XLSX.writeFile(wb, 'boltek_products_current.xlsx');
    setStatusMessage({
      text: `Exported ${products.length} products across ${grouped.size} category sheets.`,
      type: 'success',
    });
  };

  // Upload Multi-Sheet Excel (.xlsx / .xls / .csv)
  const handleExcelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (
      overrideMode === 'replace_all' &&
      !window.confirm(
        'FULL OVERRIDE: This will DELETE all existing products in Firestore and replace them with the uploaded Excel sheets. Continue?'
      )
    ) {
      if (excelInputRef.current) excelInputRef.current.value = '';
      return;
    }

    setExcelBusy(true);
    setStatusMessage(null);

    try {
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, { type: 'array' });

      // Extract any embedded images from .xlsx cells/drawings
      let embeddedImages = new Map<string, { blob: Blob; ext: string; fileName: string }>();
      if (file.name.toLowerCase().endsWith('.xlsx')) {
        try {
          embeddedImages = await extractExcelImages(data);
        } catch (imgErr) {
          console.warn('Could not extract embedded Excel images:', imgErr);
        }
      }

      const parsedItems: Omit<Product, 'id'>[] = [];
      let sheetsProcessed = 0;
      let uploadedImageCount = 0;

      for (const sheetName of workbook.SheetNames) {
        if (SKIP_SHEETS.has(sheetName.trim().toLowerCase())) continue;

        const ws = workbook.Sheets[sheetName];
        const aoa = XLSX.utils.sheet_to_json<unknown[]>(ws, { header: 1, defval: '' });
        if (aoa.length < 2) continue;

        // Locate the header row index (0-based Excel row)
        const headerRowIdx = aoa.findIndex((r) =>
          r.some((cell) => {
            const c = sanitizeCell(cell).toLowerCase();
            return c.includes('product title') || c === 'title';
          })
        );
        if (headerRowIdx === -1) continue;

        const headers = aoa[headerRowIdx].map((h) => sanitizeCell(h).toLowerCase());
        sheetsProcessed++;

        for (let rIdx = headerRowIdx + 1; rIdx < aoa.length; rIdx++) {
          const rowArr = aoa[rIdx];
          if (!rowArr || rowArr.every((c) => sanitizeCell(c) === '')) continue;

          const getCol = (...candidates: string[]): string => {
            for (let cIdx = 0; cIdx < headers.length; cIdx++) {
              const lower = headers[cIdx];
              for (const c of candidates) {
                if (lower === c || lower.startsWith(c)) {
                  return sanitizeCell(rowArr[cIdx]);
                }
              }
            }
            return '';
          };

          const title = getCol('product title', 'title');
          if (!title) continue;

          const sku = getCol('sku');
          const category = getCol('category') || sheetName.trim() || 'Other';
          const subcategory = getCol('sub-category', 'subcategory', 'sub category');
          const price = getCol('mrp', 'price');
          const brand = getCol('brand');
          const rawImage = getCol('image file name', 'image');
          const details = getCol('product details', 'brief overview', 'details') || title;
          const specs = getCol('product specifications', 'specifications', 'specs');
          const howToUse = getCol('how to use', 'instructions');
          const essay = getCol('detailed essay', 'full guide', 'essay');
          const keywords = getCol('keywords');
          const publishStatus = getCol('publish status') || 'Ready';

          let image =
            rawImage.startsWith('http://') || rawImage.startsWith('https://') || rawImage.startsWith('/')
              ? rawImage
              : rawImage
              ? `/images/shop/${rawImage}`
              : DEFAULT_PLACEHOLDER_IMG;

          // If an image is embedded in this Excel row, upload it to Firebase Storage
          const embedded = embeddedImages.get(`${sheetName}::${rIdx}`);
          if (embedded) {
            try {
              const safeName = (sku || `row_${rIdx}`).replace(/[^a-zA-Z0-9_-]/g, '_');
              const storageRef = ref(
                storage,
                `products/excel_${Date.now()}_${safeName}.${embedded.ext}`
              );
              await uploadBytes(storageRef, embedded.blob, {
                contentType: embedded.blob.type || 'image/png',
              });
              image = await getDownloadURL(storageRef);
              uploadedImageCount++;
            } catch (uploadErr) {
              console.warn(`Failed to upload embedded image for ${title}:`, uploadErr);
            }
          }

          parsedItems.push({
            sku,
            slug: slugifyProduct(title),
            title,
            category,
            subcategory,
            price,
            brand,
            image,
            details,
            specs,
            howToUse,
            essay,
            keywords,
            publishStatus,
          });
        }
      }

      if (parsedItems.length === 0) {
        setStatusMessage({
          text: 'No valid product rows found in the uploaded file. Check column headers.',
          type: 'error',
        });
        return;
      }

      if (overrideMode === 'replace_all') {
        // Delete existing products in batches
        for (let i = 0; i < products.length; i += 400) {
          const batch = writeBatch(db);
          products.slice(i, i + 400).forEach((p) => {
            batch.delete(doc(db, 'shop_products', p.id));
          });
          await batch.commit();
        }

        // Write all parsed products in batches
        for (let i = 0; i < parsedItems.length; i += 400) {
          const batch = writeBatch(db);
          parsedItems.slice(i, i + 400).forEach((item) => {
            const newRef = doc(collection(db, 'shop_products'));
            batch.set(newRef, {
              ...item,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          });
          await batch.commit();
        }

        setStatusMessage({
          text: `Full Override complete: replaced catalog with ${parsedItems.length} products from ${sheetsProcessed} sheets (${uploadedImageCount} embedded images uploaded).`,
          type: 'success',
        });
      } else {
        // Merge / Override matching by SKU or Title
        const bySku = new Map<string, Product>();
        const byTitle = new Map<string, Product>();
        products.forEach((p) => {
          if (p.sku) bySku.set(p.sku.trim().toLowerCase(), p);
          if (p.title) byTitle.set(p.title.trim().toLowerCase(), p);
        });

        let updatedCount = 0;
        let createdCount = 0;

        for (let i = 0; i < parsedItems.length; i += 400) {
          const batch = writeBatch(db);
          parsedItems.slice(i, i + 400).forEach((item) => {
            const match =
              (item.sku && bySku.get(item.sku.toLowerCase())) ||
              byTitle.get(item.title.toLowerCase());

            if (match) {
              // Keep existing uploaded image URL if Excel only has a local filename or placeholder
              const finalImage =
                match.image &&
                match.image.startsWith('https://') &&
                !item.image.startsWith('https://')
                  ? match.image
                  : item.image;

              batch.update(doc(db, 'shop_products', match.id), {
                ...item,
                image: finalImage,
                updatedAt: serverTimestamp(),
              });
              updatedCount++;
            } else {
              const newRef = doc(collection(db, 'shop_products'));
              batch.set(newRef, {
                ...item,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
              });
              createdCount++;
            }
          });
          await batch.commit();
        }

        setStatusMessage({
          text: `Synced ${sheetsProcessed} sheets: ${updatedCount} updated, ${createdCount} added (${uploadedImageCount} embedded images uploaded).`,
          type: 'success',
        });
      }

      fetchProducts();
    } catch (err: any) {
      console.error('Excel upload error:', err);
      setStatusMessage({
        text: err?.message || 'Failed to parse or upload Excel file.',
        type: 'error',
      });
    } finally {
      setExcelBusy(false);
      if (excelInputRef.current) excelInputRef.current.value = '';
    }
  };

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const renderedProducts = useMemo(() => {
    return filteredProducts.map((product) => (
      <tr key={product.id} className="hover:bg-gray-50/50">
        <td className="py-3 px-4">
          <img
            src={product.image}
            alt={product.title}
            className="w-12 h-12 rounded-lg object-cover border border-gray-200"
          />
        </td>
        <td className="py-3 px-4">
          <div className="flex items-center gap-2">
            {product.sku && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
                {product.sku}
              </span>
            )}
            <span className="font-bold text-gray-900">{product.title}</span>
          </div>
          <span className="text-xs text-gray-500 line-clamp-1 max-w-sm mt-0.5 block">
            {product.details}
          </span>
        </td>
        <td className="py-3 px-4">
          <select
            value={product.category}
            onChange={(e) => handleQuickCategoryChange(product.id, e.target.value)}
            aria-label={`Category for ${product.title}`}
            className="text-xs font-semibold rounded-full bg-gray-100 text-gray-700 px-2.5 py-1 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-flame-500"
          >
            {allCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </td>
        <td className="py-3 px-4 font-medium text-gray-900">
          {product.price || <span className="text-gray-400 text-xs italic">Not Set</span>}
        </td>
        <td className="py-3 px-4 text-right">
          <div className="flex justify-end gap-2">
            <button
              onClick={() => handleEdit(product)}
              className="p-1.5 text-gray-600 hover:text-flame-700 hover:bg-gray-100 rounded transition-all"
              title="Edit Product"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleDelete(product.id)}
              className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-all"
              title="Delete Product"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </td>
      </tr>
    ));
  }, [filteredProducts, allCategories, handleEdit, handleDelete, handleQuickCategoryChange]);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 admin-theme space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-flame-700" />
            Shop Products Manager
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Upload a multi-sheet Excel workbook (one sheet per category), export/update current products, or edit items individually.
          </p>
        </div>
        <button
          onClick={() => {
            if (showForm) resetForm();
            setShowForm(!showForm);
          }}
          className="flex items-center gap-2 bg-flame-700 hover:bg-flame-600 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors self-start md:self-auto"
        >
          {showForm ? (
            'Cancel'
          ) : (
            <>
              <Plus className="w-4 h-4" />
              Add Product
            </>
          )}
        </button>
      </div>

      {/* Excel Bulk Import / Export Bar */}
      <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <FileSpreadsheet className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-gray-900">Excel Bulk Upload &amp; Export (.xlsx)</p>
            <p className="text-xs text-gray-500">
              Each sheet/tab maps to a category. Internal sheets (Assumptions, INTERNAL Price Build) are automatically skipped.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadSampleExcel}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 text-xs font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Sample Excel</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadCurrentExcel}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 text-gray-700 text-xs font-semibold transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-flame-700" />
            <span>Download Current Excel</span>
          </button>

          <select
            value={overrideMode}
            onChange={(e) => setOverrideMode(e.target.value as 'merge' | 'replace_all')}
            aria-label="Excel upload mode"
            className="px-2.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700"
          >
            <option value="merge">Override Matching (Keep Others)</option>
            <option value="replace_all">Full Override (Replace All)</option>
          </select>

          <input
            ref={excelInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleExcelUpload}
            className="hidden"
          />

          <button
            type="button"
            disabled={excelBusy}
            onClick={() => excelInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors disabled:opacity-50"
          >
            {excelBusy ? <Loader className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
            <span>{excelBusy ? 'Processing...' : 'Upload Excel'}</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div
          className={`p-3.5 rounded-xl border flex items-center justify-between text-xs font-semibold ${
            statusMessage.type === 'success'
              ? 'bg-green-50 text-green-800 border-green-200'
              : 'bg-red-50 text-red-800 border-red-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="text-gray-400 hover:text-gray-600">
            &times;
          </button>
        </div>
      )}

      {/* Add / Edit Single Product Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 rounded-xl p-6 border border-gray-200 space-y-5">
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {editingId ? 'Edit Product' : 'Add New Product'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-flame-500 focus:border-flame-500"
                placeholder="Co2 Fire Extinguisher 2kg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">SKU</label>
              <input
                type="text"
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-2 text-sm font-mono focus:ring-flame-500 focus:border-flame-500"
                placeholder="BLT-EXT-R01"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
              <input
                type="text"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-flame-500 focus:border-flame-500"
                placeholder="Indian make / SRI / Kartar"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <input
                list="product-category-options"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value, subcategory: '' })}
                className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-flame-500 focus:border-flame-500"
                placeholder="Select or type category..."
              />
              <datalist id="product-category-options">
                {allCategories.map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sub-category</label>
              <input
                list="product-subcategory-options"
                value={form.subcategory}
                onChange={(e) => setForm({ ...form, subcategory: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-flame-500 focus:border-flame-500"
                placeholder="Select or type sub-category..."
              />
              <datalist id="product-subcategory-options">
                {getSubcategoriesFor(form.category).map((sub) => (
                  <option key={sub} value={sub} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price / MRP (NPR)</label>
              <input
                type="text"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-flame-500 focus:border-flame-500"
                placeholder="e.g. NPR 3,500 or Price on request"
              />
            </div>
          </div>

          {/* Image Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Image</label>
            <div className="flex gap-2 mb-3">
              <button
                type="button"
                onClick={() => setImageMode('upload')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  imageMode === 'upload'
                    ? 'bg-flame-50 border-flame-300 text-flame-700'
                    : 'bg-white border-gray-300 text-gray-600'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Upload File
              </button>
              <button
                type="button"
                onClick={() => setImageMode('url')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  imageMode === 'url'
                    ? 'bg-flame-50 border-flame-300 text-flame-700'
                    : 'bg-white border-gray-300 text-gray-600'
                }`}
              >
                <LinkIcon className="w-3.5 h-3.5" />
                Image URL
              </button>
            </div>

            {imageMode === 'upload' ? (
              <div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-flame-50 file:text-flame-700 hover:file:bg-flame-100"
                />
                {uploadProgress > 0 && (
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-flame-600 h-1.5 rounded-full transition-all"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                )}
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-flame-500 focus:border-flame-500"
                  placeholder="https://... or /images/shop/BLT-EXT-R01.jpg"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Details / Brief Overview *</label>
            <textarea
              required
              rows={3}
              value={form.details}
              onChange={(e) => setForm({ ...form, details: e.target.value })}
              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-flame-500 focus:border-flame-500"
              placeholder="Provide a brief summary of the product."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Specifications (One per line)</label>
            <textarea
              rows={4}
              value={form.specs}
              onChange={(e) => setForm({ ...form, specs: e.target.value })}
              className="w-full border border-gray-300 rounded-lg p-2 text-sm font-mono text-xs focus:ring-flame-500 focus:border-flame-500"
              placeholder="Capacity: 2kg&#10;Working Pressure: 15 Bar"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">How To Use Instructions</label>
            <textarea
              rows={4}
              value={form.howToUse}
              onChange={(e) => setForm({ ...form, howToUse: e.target.value })}
              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-flame-500 focus:border-flame-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Essay / Full Guide (Up to 1800 words)</label>
            <textarea
              rows={8}
              value={form.essay}
              onChange={(e) => setForm({ ...form, essay: e.target.value })}
              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-flame-500 focus:border-flame-500 leading-relaxed"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={uploading}
              className="flex-1 bg-flame-700 hover:bg-flame-600 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {uploading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  {editingId ? 'Update Product' : 'Add Product'}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors"
            >
              Reset
            </button>
          </div>
        </form>
      )}

      {/* Category Filter Tabs & Bulk Rename */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 pb-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setShowRenameCategory(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              selectedCategory === 'All'
                ? 'bg-flame-700 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({products.length})
          </button>
          {allCategories.map((cat) => {
            const count = products.filter((p) => p.category === cat).length;
            if (count === 0 && !DEFAULT_CATEGORIES.includes(cat)) return null;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setRenameCategoryValue(cat);
                  setShowRenameCategory(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-flame-700 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {selectedCategory !== 'All' && (
          <button
            type="button"
            onClick={() => {
              setRenameCategoryValue(selectedCategory);
              setShowRenameCategory((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-flame-700 hover:text-flame-600 shrink-0"
          >
            <FolderEdit className="w-3.5 h-3.5" />
            <span>Rename Category</span>
          </button>
        )}
      </div>

      {showRenameCategory && selectedCategory !== 'All' && (
        <form onSubmit={handleRenameCategory} className="flex flex-wrap items-center gap-2 bg-flame-50 p-3 rounded-xl border border-flame-200">
          <span className="text-xs font-semibold text-flame-900">
            Rename &quot;{selectedCategory}&quot; to:
          </span>
          <input
            type="text"
            required
            value={renameCategoryValue}
            onChange={(e) => setRenameCategoryValue(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-lg border border-flame-300 bg-white"
          />
          <button
            type="submit"
            disabled={excelBusy}
            className="px-3 py-1.5 rounded-lg bg-flame-700 text-white text-xs font-semibold hover:bg-flame-600"
          >
            Apply to All
          </button>
        </form>
      )}

      {/* Products Table */}
      {loading ? (
        <div className="text-center py-12">
          <Loader className="w-8 h-8 text-flame-700 animate-spin mx-auto mb-2" />
          <p className="text-gray-500 text-sm">Loading products catalog...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <ShoppingBag className="w-10 h-10 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-500 text-sm font-medium">No products in this category</p>
          <p className="text-gray-400 text-xs mt-1">
            Upload an Excel workbook or click &quot;Add Product&quot; above.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="py-3 px-4 font-semibold text-gray-700">Image</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Product details</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Category</th>
                <th className="py-3 px-4 font-semibold text-gray-700">Price</th>
                <th className="py-3 px-4 font-semibold text-gray-700 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150">{renderedProducts}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
