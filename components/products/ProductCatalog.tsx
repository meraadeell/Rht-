'use client';

import { useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import type { Product, ProductCategory } from '@/lib/products';
import { CATEGORIES } from '@/lib/products';
import { ProductCard } from './ProductCard';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type SortKey = 'featured' | 'category' | 'gsm-asc' | 'gsm-desc';

const GSM_BANDS = [
  { label: 'All weights', min: 0, max: Infinity },
  { label: 'Up to 300 GSM', min: 0, max: 300 },
  { label: '300 – 600 GSM', min: 300, max: 600 },
  { label: '600 GSM +', min: 600, max: Infinity },
];

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'Newest' },
  { key: 'category', label: 'Category' },
  { key: 'gsm-asc', label: 'GSM: Low – High' },
  { key: 'gsm-desc', label: 'GSM: High – Low' },
];

export function ProductCatalog({
  products,
  materials,
  sizes,
  initialCategory,
}: {
  products: Product[];
  materials: string[];
  sizes: string[];
  initialCategory?: ProductCategory;
}) {
  const [categories, setCategories] = useState<ProductCategory[]>(
    initialCategory ? [initialCategory] : []
  );
  const [gsmBand, setGsmBand] = useState(0);
  const [material, setMaterial] = useState<string>('');
  const [size, setSize] = useState<string>('');
  const [sort, setSort] = useState<SortKey>('featured');
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleCategory = (c: ProductCategory) =>
    setCategories((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );

  const filtered = useMemo(() => {
    const band = GSM_BANDS[gsmBand];
    let list = products.filter((p) => {
      if (categories.length && !categories.includes(p.category)) return false;
      if (gsmBand > 0) {
        if (p.gsm === undefined) return false;
        if (p.gsm < band.min || p.gsm >= band.max) return false;
      }
      if (material && p.material !== material) return false;
      if (size && !p.sizes.includes(size)) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'category':
          return a.category.localeCompare(b.category);
        case 'gsm-asc':
          return (a.gsm ?? Infinity) - (b.gsm ?? Infinity);
        case 'gsm-desc':
          return (b.gsm ?? -Infinity) - (a.gsm ?? -Infinity);
        default:
          return 0;
      }
    });
    return list;
  }, [products, categories, gsmBand, material, size, sort]);

  const hasFilters =
    categories.length > 0 || gsmBand > 0 || material !== '' || size !== '';

  const clearAll = () => {
    setCategories(initialCategory ? [initialCategory] : []);
    setGsmBand(0);
    setMaterial('');
    setSize('');
  };

  const Filters = (
    <div className="space-y-8">
      <FilterGroup title="Category">
        <div className="space-y-2.5">
          {CATEGORIES.map((c) => (
            <label
              key={c.slug}
              className="flex cursor-pointer items-center gap-3 text-sm text-brand-charcoal/80"
            >
              <input
                type="checkbox"
                checked={categories.includes(c.slug)}
                onChange={() => toggleCategory(c.slug)}
                className="h-4 w-4 accent-brand-red"
              />
              {c.name}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="GSM Range">
        <div className="space-y-2.5">
          {GSM_BANDS.map((b, i) => (
            <label
              key={b.label}
              className="flex cursor-pointer items-center gap-3 text-sm text-brand-charcoal/80"
            >
              <input
                type="radio"
                name="gsm"
                checked={gsmBand === i}
                onChange={() => setGsmBand(i)}
                className="h-4 w-4 accent-brand-red"
              />
              {b.label}
            </label>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Material">
        <select
          value={material}
          onChange={(e) => setMaterial(e.target.value)}
          className="h-11 w-full border border-brand-charcoal/20 bg-white px-3 text-sm text-brand-charcoal focus:border-brand-red focus:outline-none"
        >
          <option value="">All materials</option>
          {materials.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </FilterGroup>

      <FilterGroup title="Size">
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="h-11 w-full border border-brand-charcoal/20 bg-white px-3 text-sm text-brand-charcoal focus:border-brand-red focus:outline-none"
        >
          <option value="">All sizes</option>
          {sizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </FilterGroup>

      {hasFilters && (
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand-red"
        >
          <X className="h-3.5 w-3.5" />
          Clear filters
        </button>
      )}
    </div>
  );

  return (
    <div className="container-tight grid gap-10 py-14 lg:grid-cols-[240px_1fr] lg:gap-14">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <h2 className="mb-6 font-serif text-xl text-brand-charcoal">
            Filter
          </h2>
          {Filters}
        </div>
      </aside>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-charcoal/10 pb-5">
          <p className="text-sm text-brand-charcoal/60">
            {filtered.length} product{filtered.length === 1 ? '' : 's'}
          </p>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
            <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-brand-charcoal/60">
              Sort
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="h-10 border border-brand-charcoal/20 bg-white px-3 text-sm normal-case tracking-normal text-brand-charcoal focus:border-brand-red focus:outline-none"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-serif text-2xl text-brand-charcoal">
              No products match those filters.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-4 text-xs uppercase tracking-widest text-brand-red"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile filter drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-brand-charcoal/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-white p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl text-brand-charcoal">Filter</h2>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close filters"
              >
                <X className="h-5 w-5 text-brand-charcoal" />
              </button>
            </div>
            {Filters}
            <Button
              className="mt-8 w-full"
              onClick={() => setMobileOpen(false)}
            >
              Show {filtered.length} results
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-medium uppercase tracking-widest text-brand-charcoal/50">
        {title}
      </h3>
      {children}
    </div>
  );
}
