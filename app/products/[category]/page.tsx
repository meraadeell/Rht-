import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageHeader } from '@/components/layout/PageHeader';
import { ProductCatalog } from '@/components/products/ProductCatalog';
import {
  CATEGORIES,
  categoryMap,
  getProductsByCategory,
  type ProductCategory,
} from '@/lib/products';

type Params = { params: { category: string } };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

const isCategory = (c: string): c is ProductCategory =>
  CATEGORIES.some((cat) => cat.slug === c);

export function generateMetadata({ params }: Params): Metadata {
  if (!isCategory(params.category)) return { title: 'Products' };
  const cat = categoryMap[params.category];
  return {
    title: cat.name,
    description: cat.blurb,
  };
}

export default function CategoryPage({ params }: Params) {
  if (!isCategory(params.category)) notFound();
  const cat = categoryMap[params.category];
  const items = getProductsByCategory(params.category);

  const materials = Array.from(new Set(items.map((p) => p.material))).sort();
  const sizes = Array.from(new Set(items.flatMap((p) => p.sizes))).sort();

  return (
    <>
      <PageHeader eyebrow="Collection" title={cat.name} intro={cat.blurb} />

      <div className="border-b border-brand-charcoal/10 bg-white">
        <nav className="container-tight flex gap-6 overflow-x-auto py-4 text-xs uppercase tracking-widest no-scrollbar">
          <Link
            href="/products"
            className="whitespace-nowrap text-brand-charcoal/60 hover:text-brand-red"
          >
            All
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/products/${c.slug}`}
              className={`whitespace-nowrap ${
                c.slug === cat.slug
                  ? 'text-brand-red'
                  : 'text-brand-charcoal/60 hover:text-brand-red'
              }`}
            >
              {c.name}
            </Link>
          ))}
        </nav>
      </div>

      <ProductCatalog
        products={items}
        materials={materials}
        sizes={sizes}
        initialCategory={cat.slug}
      />
    </>
  );
}
