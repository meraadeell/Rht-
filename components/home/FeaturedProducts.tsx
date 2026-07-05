import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { products } from '@/lib/products';
import { ProductCard } from '@/components/products/ProductCard';
import { Reveal } from '@/components/ui/reveal';

const featured = [
  'ba-01',
  'bl-01',
  'ba-02',
  'bl-02',
  'ba-06',
  'bl-05',
  'ba-05',
  'bl-07',
];

export function FeaturedProducts() {
  const items = featured
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as typeof products;

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-tight">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label-eyebrow">Featured</p>
              <h2 className="mt-3 font-serif text-3xl text-brand-charcoal sm:text-4xl">
                Hero products.
              </h2>
            </div>
            <Link
              href="/products"
              className="link-underline text-xs uppercase tracking-widest"
            >
              View All Products
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product, i) => (
            <Reveal key={product.id} delay={(i % 4) * 0.05}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
