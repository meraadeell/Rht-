import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '@/lib/products';
import { Reveal } from '@/components/ui/reveal';

export function Categories() {
  return (
    <section className="bg-brand-cream py-20 lg:py-28">
      <div className="container-tight">
        <Reveal>
          <p className="label-eyebrow">The Collection</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl text-brand-charcoal sm:text-4xl">
            Five categories, one uncompromising standard.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <Reveal
              key={cat.slug}
              delay={i * 0.06}
              className={i === 0 ? 'lg:col-span-2' : ''}
            >
              <Link
                href={`/products/${cat.slug}`}
                className="group relative block h-full overflow-hidden"
              >
                <div
                  className={`relative ${
                    i === 0 ? 'aspect-[16/10] lg:aspect-[2/1]' : 'aspect-[4/3]'
                  }`}
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/70 via-brand-charcoal/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-serif text-2xl text-white">
                      {cat.name}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/80">
                      View Collection
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                    <span className="mt-3 block h-px w-0 bg-brand-red transition-all duration-500 group-hover:w-16" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
