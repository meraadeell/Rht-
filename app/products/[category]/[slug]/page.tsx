import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Check, Download } from 'lucide-react';
import { ProductGallery } from '@/components/products/ProductGallery';
import { ProductCard } from '@/components/products/ProductCard';
import { QuoteModalButton } from '@/components/products/QuoteModalButton';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import {
  products,
  getProduct,
  getRelatedProducts,
  categoryMap,
} from '@/lib/products';
import { siteConfig } from '@/lib/site';

type Params = { params: { category: string; slug: string } };

export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const product = getProduct(params.category, params.slug);
  if (!product) return { title: 'Product' };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} · ${siteConfig.shortName}`,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

export default function ProductDetailPage({ params }: Params) {
  const product = getProduct(params.category, params.slug);
  if (!product) notFound();

  const cat = categoryMap[product.category];
  const related = getRelatedProducts(product);

  const specs: { label: string; value: string }[] = [
    { label: 'Material', value: product.material },
    ...(product.gsm ? [{ label: 'GSM', value: `${product.gsm} g/m²` }] : []),
    { label: 'Sizes', value: product.sizes.join(', ') },
    { label: 'Finish', value: product.finish },
    { label: 'Care', value: product.care },
  ];

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    category: cat.name,
    material: product.material,
    brand: { '@type': 'Brand', name: siteConfig.shortName },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="container-tight py-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-brand-charcoal/50"
        >
          <Link href="/products" className="hover:text-brand-red">
            Products
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link
            href={`/products/${cat.slug}`}
            className="hover:text-brand-red"
          >
            {cat.name}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-brand-charcoal/80">{product.name}</span>
        </nav>
      </div>

      <section className="container-tight grid gap-12 pb-20 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.gallery} alt={product.name} />

        <div>
          <p className="label-eyebrow">{cat.name}</p>
          <h1 className="mt-3 font-serif text-4xl text-brand-charcoal sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-lg italic text-brand-charcoal/60">
            {product.tagline}
          </p>
          <p className="mt-6 leading-relaxed text-brand-charcoal/75">
            {product.description}
          </p>

          <div className="mt-8 border-t border-brand-charcoal/10">
            <dl className="divide-y divide-brand-charcoal/10">
              {specs.map((s) => (
                <div
                  key={s.label}
                  className="grid grid-cols-3 gap-4 py-3.5 text-sm"
                >
                  <dt className="text-xs uppercase tracking-widest text-brand-charcoal/50">
                    {s.label}
                  </dt>
                  <dd className="col-span-2 text-brand-charcoal/80">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <QuoteModalButton productName={product.name} />
            <Button asChild variant="ghost" size="lg">
              <a href="/spec-sheet-placeholder.pdf" download>
                <Download className="h-4 w-4" />
                Spec Sheet
              </a>
            </Button>
          </div>

          <div className="mt-10">
            <h2 className="text-xs uppercase tracking-widest text-brand-charcoal/50">
              Features
            </h2>
            <ul className="mt-4 space-y-3">
              {product.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-brand-charcoal/80">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-brand-charcoal/10 bg-brand-cream py-20">
          <div className="container-tight">
            <Reveal>
              <div className="flex items-end justify-between">
                <h2 className="font-serif text-3xl text-brand-charcoal">
                  Related Products
                </h2>
                <Link
                  href={`/products/${cat.slug}`}
                  className="link-underline text-xs uppercase tracking-widest"
                >
                  View {cat.name}
                </Link>
              </div>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
