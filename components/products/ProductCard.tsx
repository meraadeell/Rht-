import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/products';
import { categoryMap } from '@/lib/products';

export function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.category}/${product.slug}`;
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-square overflow-hidden bg-brand-cream">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.gsm ? (
          <span className="absolute left-3 top-3 bg-white/90 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-widest text-brand-charcoal">
            {product.gsm} GSM
          </span>
        ) : null}
      </div>
      <div className="pt-4">
        <p className="label-eyebrow">{categoryMap[product.category].name}</p>
        <h3 className="mt-1.5 font-serif text-xl text-brand-charcoal">
          {product.name}
        </h3>
        <span className="mt-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-brand-charcoal/60 transition-colors group-hover:text-brand-red">
          View Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
