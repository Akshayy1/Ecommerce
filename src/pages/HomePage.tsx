import React, { useEffect, useState, useCallback } from 'react';
import { useHistory } from 'react-router-dom';
import { fetchProducts, fetchCategories, Product, Category } from '../api/products';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

function parseSearch(search: string): Record<string, string> {
  return Object.fromEntries(new URLSearchParams(search));
}

function buildSearch(params: Record<string, string | number | undefined>): string {
  const urlParams = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== '' && v !== undefined && v !== null) {
      urlParams.set(k, String(v));
    }
  });
  const str = urlParams.toString();
  return str ? '?' + str : '';
}

export default function HomePage() {
  const history = useHistory();
  const qs = parseSearch(history.location.search);
  const activeCategoryIds = qs.categories ? qs.categories.split(',').filter(Boolean) : [];
  const activeSort = qs.sort || '';

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (err) {
        // ignore
      }
    };
    loadCategories();
  }, []);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProducts({ categoryIds: activeCategoryIds, sort: activeSort });
      setProducts(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategoryIds.join(','), activeSort]);

  useEffect(() => { loadProducts(); }, [loadProducts]);

  const handleCategoryClick = (id: string | number) => {
    const strId = String(id);
    let nextCategories = [...activeCategoryIds];

    if (strId === '') {
      nextCategories = [];
    } else {
      if (nextCategories.includes(strId)) {
        nextCategories = nextCategories.filter(c => c !== strId);
      } else {
        nextCategories.push(strId);
      }
    }

    const search = buildSearch({
      categories: nextCategories.join(','),
      sort: activeSort
    });
    history.push({ pathname: '/', search });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const search = buildSearch({
      categories: activeCategoryIds.join(','),
      sort: e.target.value
    });
    history.push({ pathname: '/', search });
  };

  const handleProductClick = (id: string | number) => {
    history.push(`/product/${id}/details`);
  };

  const chipBaseClasses = "shrink-0 px-3 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap border";
  const chipActiveClasses = "bg-zinc-800 text-zinc-100 border-zinc-700 shadow-sm";
  const chipInactiveClasses = "bg-transparent border-transparent text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200";

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 page-enter">
      <section className="pt-10 px-6 pb-8 border-b border-zinc-800 text-center">
        <h1 className="text-3xl font-bold text-zinc-100 mb-2 mt-0">Discover Our Collection</h1>
        <p className="text-base text-zinc-400">Premium products, curated for you. Click any item to learn more.</p>
      </section>

      <main className="flex-1 px-4 sm:px-8 pb-[60px] max-w-[1280px] w-full mx-auto relative mt-6">
        {categories.length > 0 && (
          <div className="mb-6 w-full transition-all">
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-2 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4">

              <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto scrollbar-hide px-2">
                <button
                  id="category-chip-all"
                  className={`${chipBaseClasses} ${activeCategoryIds.length === 0 ? chipActiveClasses : chipInactiveClasses}`}
                  onClick={() => handleCategoryClick('')}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    id={`category-chip-${cat.id}`}
                    className={`${chipBaseClasses} ${activeCategoryIds.includes(String(cat.id)) ? chipActiveClasses : chipInactiveClasses}`}
                    onClick={() => handleCategoryClick(String(cat.id))}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              <div className="hidden sm:block w-px h-6 bg-zinc-800 shrink-0"></div>

              <div className="relative w-full sm:w-auto shrink-0 px-2 sm:px-0 sm:pr-2 pb-2 sm:pb-0">
                <select value={activeSort} onChange={handleSortChange} className="w-full sm:w-auto appearance-none bg-zinc-950 border border-zinc-800 text-zinc-100 py-1.5 pl-3 pr-8 rounded-md text-sm font-medium outline-none focus:border-zinc-600 transition-colors cursor-pointer hover:bg-zinc-900">
                  <option value="">Sort: Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <svg className="absolute right-4 sm:right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8888aa] pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </div>

            </div>
          </div>
        )}

        {error && <p className="text-center py-10 px-5 text-red-400 text-base">⚠ {error}</p>}

        {!error && loading && (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-[320px] rounded-lg bg-zinc-900 animate-pulse border border-zinc-800" />
            ))}
          </div>
        )}

        {!error && !loading && products.length === 0 && (
          <p className="text-center py-[80px] px-5 text-zinc-400 text-base">No products found for this category.</p>
        )}

        {!error && !loading && products.length > 0 && (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6" id="product-grid">
            {products.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onClick={() => handleProductClick(p.id)}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
