"use client";
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { db } from '../lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import {
  Loader,
  ShoppingBag,
  Eye,
  Search,
  SlidersHorizontal,
  X,
  MessageCircle,
  Tag,
  ArrowUpDown,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SHOP_CATEGORIES, getSubcategoriesFor, slugifyProduct } from '../lib/shopCategories';

export interface Product {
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
  keywords?: string;
  publishStatus?: string;
}

interface ShopPageProps {
  initialProducts?: Product[];
}

function parseNumericPrice(price?: string): number | null {
  if (!price) return null;
  const cleaned = price.replace(/,/g, '');
  const match = cleaned.match(/(\d+(\.\d+)?)/);
  return match ? Number(match[1]) : null;
}

export default function ShopPage({ initialProducts }: ShopPageProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(initialProducts || []);
  const [loading, setLoading] = useState(!initialProducts);

  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSubcategory, setActiveSubcategory] = useState('All');
  const [activeBrand, setActiveBrand] = useState('All');
  const [priceFilter, setPriceFilter] = useState<'all' | 'priced' | 'quote'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'az' | 'za' | 'price_asc' | 'price_desc'>('default');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (initialProducts) return;
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, 'shop_products'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map((docSnap) => {
          const p = docSnap.data();
          return {
            id: docSnap.id,
            slug: p.slug || '',
            sku: p.sku || '',
            title: p.title || '',
            category: p.category || 'Other',
            subcategory: p.subcategory || '',
            price: p.price || '',
            brand: p.brand || '',
            image: p.image || '',
            details: p.details || '',
            keywords: p.keywords || '',
            publishStatus: p.publishStatus || '',
          } as Product;
        });
        setProducts(data);
      } catch (err) {
        console.error('Error fetching shop catalog:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [initialProducts]);

  // Main categories from SHOP_CATEGORIES + any extra categories in Firestore data
  const categoryStats = useMemo(() => {
    const counts = new Map<string, number>();
    SHOP_CATEGORIES.forEach((c) => counts.set(c.name, 0));
    products.forEach((p) => {
      const cat = (p.category || 'Other').trim();
      counts.set(cat, (counts.get(cat) || 0) + 1);
    });
    return Array.from(counts.entries());
  }, [products]);

  // Sub-categories for the currently selected main category
  const activeSubcategories = useMemo(() => {
    if (activeCategory === 'All') return [];
    const configured = getSubcategoriesFor(activeCategory);
    const fromData = products
      .filter((p) => p.category === activeCategory && p.subcategory)
      .map((p) => (p.subcategory || '').trim())
      .filter(Boolean);
    return Array.from(new Set([...configured, ...fromData]));
  }, [activeCategory, products]);

  // Sync URL ?category= param with dynamic categories
  useEffect(() => {
    const catParam = searchParams.get('category');
    if (!catParam || categoryStats.length === 0) return;
    const lower = catParam.toLowerCase();
    const matched = categoryStats.find(
      ([cat]) =>
        cat.toLowerCase() === lower ||
        cat.toLowerCase().includes(lower) ||
        lower.includes(cat.toLowerCase())
    );
    if (matched) {
      setActiveCategory(matched[0]);
      setActiveSubcategory('All');
    }
  }, [searchParams, categoryStats]);

  // Dynamic brands from actual data
  const brands = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      const b = (p.brand || '').trim();
      if (b && b.toLowerCase() !== 'not specified') {
        set.add(b);
      }
    });
    return ['All', ...Array.from(set).sort()];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (
        activeSubcategory !== 'All' &&
        (p.subcategory || '').trim().toLowerCase() !== activeSubcategory.toLowerCase()
      ) {
        return false;
      }
      if (activeBrand !== 'All' && (p.brand || '').trim() !== activeBrand) return false;

      const numericPrice = parseNumericPrice(p.price);
      if (priceFilter === 'priced' && numericPrice === null) return false;
      if (priceFilter === 'quote' && numericPrice !== null) return false;

      if (q) {
        const hay = `${p.title} ${p.sku || ''} ${p.brand || ''} ${p.category} ${p.subcategory || ''} ${p.details} ${p.keywords || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'az') return [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (sortBy === 'za') return [...list].sort((a, b) => b.title.localeCompare(a.title));
    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => (parseNumericPrice(a.price) ?? Infinity) - (parseNumericPrice(b.price) ?? Infinity));
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => (parseNumericPrice(b.price) ?? -1) - (parseNumericPrice(a.price) ?? -1));
    }
    return list;
  }, [products, activeCategory, activeSubcategory, activeBrand, priceFilter, sortBy, searchQuery]);

  const hasActiveFilters =
    activeCategory !== 'All' ||
    activeSubcategory !== 'All' ||
    activeBrand !== 'All' ||
    priceFilter !== 'all' ||
    searchQuery.trim() !== '';

  const clearFilters = () => {
    setActiveCategory('All');
    setActiveSubcategory('All');
    setActiveBrand('All');
    setPriceFilter('all');
    setSearchQuery('');
    setSortBy('default');
  };

  return (
    <div className="min-h-screen bg-ivory-100 flex flex-col">
      <Navbar />

      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Marketplace Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-burgundy-900 tracking-tight">
                Fire Safety Equipment Shop
              </h1>
              <p className="mt-2 text-gray-600 max-w-2xl text-sm sm:text-base leading-relaxed">
                Browse certified extinguishers, hydrants, valves, alarms, and safety gear across Nepal.
                Filter by category, brand, or keyword, or request an instant WhatsApp quote.
              </p>
            </div>

            {!loading && (
              <div className="text-sm font-semibold text-burgundy-800 bg-white px-4 py-2.5 rounded-xl border border-ivory-300 shadow-xs shrink-0">
                Showing <span className="text-scarlet-600 font-bold">{filteredProducts.length}</span> of{' '}
                <span>{products.length}</span> products
              </div>
            )}
          </div>

          {/* Search & Sort Top Toolbar */}
          {!loading && products.length > 0 && (
            <div className="bg-white rounded-2xl p-4 border border-ivory-300 shadow-xs mb-8 flex flex-col md:flex-row items-stretch md:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by product name, SKU, brand, or keyword..."
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-ivory-300 bg-ivory-50 text-sm focus:outline-none focus:ring-2 focus:ring-burgundy-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {brands.length > 1 && (
                  <select
                    value={activeBrand}
                    onChange={(e) => setActiveBrand(e.target.value)}
                    aria-label="Filter by brand"
                    className="px-3 py-2.5 rounded-xl border border-ivory-300 bg-ivory-50 text-xs font-semibold text-burgundy-900"
                  >
                    {brands.map((b) => (
                      <option key={b} value={b}>
                        {b === 'All' ? 'All Brands' : b}
                      </option>
                    ))}
                  </select>
                )}

                <select
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value as 'all' | 'priced' | 'quote')}
                  aria-label="Filter by price availability"
                  className="px-3 py-2.5 rounded-xl border border-ivory-300 bg-ivory-50 text-xs font-semibold text-burgundy-900"
                >
                  <option value="all">All Pricing</option>
                  <option value="priced">With Listed Price</option>
                  <option value="quote">Price on Request</option>
                </select>

                <div className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-ivory-300 bg-ivory-50">
                  <ArrowUpDown className="w-3.5 h-3.5 text-burgundy-700" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    aria-label="Sort products"
                    className="bg-transparent text-xs font-semibold text-burgundy-900 focus:outline-none"
                  >
                    <option value="default">Sort: Featured</option>
                    <option value="az">Name: A to Z</option>
                    <option value="za">Name: Z to A</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                  </select>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="px-3 py-2.5 rounded-xl bg-scarlet-50 text-scarlet-700 hover:bg-scarlet-100 text-xs font-semibold transition-colors"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Marketplace Layout: Sidebar Categories + Product Grid */}
          {loading ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-xs border border-ivory-300">
              <Loader className="w-8 h-8 text-burgundy-700 animate-spin mx-auto mb-3" />
              <p className="text-gray-500 text-sm">Loading marketplace catalog...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-xs border border-ivory-300 flex flex-col items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-gray-300 mb-3" />
              <h3 className="text-lg font-bold text-burgundy-900 mb-1">No Products Available</h3>
              <p className="text-gray-500 text-sm max-w-sm">
                There are currently no products uploaded to our shop catalog.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Category Sidebar */}
              <aside className="lg:col-span-3 bg-white rounded-2xl p-5 border border-ivory-300 shadow-xs lg:sticky lg:top-28">
                <div className="flex items-center gap-2 pb-3 mb-3 border-b border-ivory-200">
                  <SlidersHorizontal className="w-4 h-4 text-burgundy-700" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-burgundy-900">
                    Categories
                  </h2>
                </div>

                <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('All');
                      setActiveSubcategory('All');
                    }}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                      activeCategory === 'All'
                        ? 'bg-burgundy-700 text-white'
                        : 'text-gray-700 hover:bg-ivory-100'
                    }`}
                  >
                    <span>All Categories</span>
                    <span
                      className={`ml-2 px-2 py-0.5 rounded-full text-[11px] ${
                        activeCategory === 'All' ? 'bg-white/20 text-white' : 'bg-ivory-200 text-gray-600'
                      }`}
                    >
                      {products.length}
                    </span>
                  </button>

                  {categoryStats.map(([cat, count]) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat);
                        setActiveSubcategory('All');
                      }}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                        activeCategory === cat
                          ? 'bg-burgundy-700 text-white'
                          : 'text-gray-700 hover:bg-ivory-100'
                      }`}
                    >
                      <span className="truncate">{cat}</span>
                      <span
                        className={`ml-2 px-2 py-0.5 rounded-full text-[11px] ${
                          activeCategory === cat ? 'bg-white/20 text-white' : 'bg-ivory-200 text-gray-600'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  ))}
                </div>
              </aside>

              {/* Product Grid */}
              <div className="lg:col-span-9">
                {activeSubcategories.length > 0 && (
                  <div className="mb-6 flex flex-wrap items-center gap-2 bg-white p-3.5 rounded-2xl border border-ivory-300 shadow-xs">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mr-1">
                      Sub-categories:
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSubcategory('All')}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                        activeSubcategory === 'All'
                          ? 'bg-burgundy-700 text-white'
                          : 'bg-ivory-100 text-gray-700 hover:bg-ivory-200'
                      }`}
                    >
                      All
                    </button>
                    {activeSubcategories.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => setActiveSubcategory(sub)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                          activeSubcategory === sub
                            ? 'bg-burgundy-700 text-white'
                            : 'bg-ivory-100 text-gray-700 hover:bg-ivory-200'
                        }`}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                )}

                {filteredProducts.length === 0 ? (
                  <div className="text-center py-20 bg-white rounded-2xl shadow-xs border border-ivory-300 flex flex-col items-center justify-center">
                    <ShoppingBag className="w-12 h-12 text-gray-300 mb-3" />
                    <h3 className="text-lg font-bold text-burgundy-900 mb-1">No Matching Products</h3>
                    <p className="text-gray-500 text-sm max-w-sm">
                      Try clearing your search or selecting a different category or brand filter.
                    </p>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-4 bg-burgundy-700 hover:bg-burgundy-800 text-white font-semibold px-5 py-2 rounded-xl text-xs transition-colors"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProducts.map((product) => {
                      const productHref = `/shop/${product.slug || slugifyProduct(product.title) || product.id}`;
                      const waText = encodeURIComponent(
                        `Hello BolteK, I would like to order: ${product.title}${
                          product.sku ? ` (SKU: ${product.sku})` : ''
                        }`
                      );
                      return (
                        <article
                          key={product.id}
                          onClick={() => router.push(productHref)}
                          className="cursor-pointer bg-white rounded-2xl border border-ivory-300 shadow-xs hover:shadow-md hover:border-burgundy-300 transition-all flex flex-col overflow-hidden group"
                        >
                          <Link href={productHref} className="relative h-52 bg-ivory-50 overflow-hidden block">
                            <img
                              src={product.image}
                              alt={product.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[11px] font-bold text-burgundy-800 shadow-xs">
                              {product.category}
                            </span>
                            {product.brand && product.brand.toLowerCase() !== 'not specified' && (
                              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-burgundy-900/85 text-[10px] font-semibold text-white">
                                {product.brand}
                              </span>
                            )}
                          </Link>

                          <div className="p-5 flex-1 flex flex-col justify-between">
                            <div>
                              {product.sku && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-gray-500 mb-1">
                                  <Tag className="w-3 h-3" />
                                  {product.sku}
                                </span>
                              )}
                              <Link href={productHref}>
                                <h3 className="text-base font-bold text-burgundy-900 group-hover:text-scarlet-600 transition-colors line-clamp-2">
                                  {product.title}
                                </h3>
                              </Link>
                              <p className="mt-2 text-xs text-gray-600 line-clamp-2 leading-relaxed">
                                {product.details}
                              </p>
                            </div>

                            <div className="mt-4 pt-4 border-t border-ivory-200">
                              <div className="flex items-center justify-between mb-3">
                                <span className="text-xs text-gray-500 font-medium">Price</span>
                                <span className="text-sm font-extrabold text-burgundy-900">
                                  {product.price || 'Price on Request'}
                                </span>
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                <Link
                                  href={productHref}
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-ivory-100 hover:bg-ivory-200 text-burgundy-900 text-xs font-semibold transition-colors"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>Details</span>
                                </Link>
                                <a
                                  href={`https://wa.me/9779766866032?text=${waText}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold transition-colors"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                  <span>Order Now</span>
                                </a>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
