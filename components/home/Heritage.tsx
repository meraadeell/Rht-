import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';

export function Heritage() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-tight grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-brand-cream">
            <Image
              src="https://images.unsplash.com/photo-1591116318584-96e8f28b8b8f?auto=format&fit=crop&w=1200&q=80"
              alt="Weaving and textile craftsmanship"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <p className="label-eyebrow">Our Heritage</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-brand-charcoal sm:text-4xl lg:text-5xl">
              Since 1992, RHT has woven trust into every thread.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-brand-charcoal/70">
              What began as a single supply line has grown into a name that
              hospitality procurement teams reach for by default. Three decades
              on, our looms still run to one principle: linen that performs,
              stay after stay, wash after wash.
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-charcoal/70">
              We measure ourselves not in metres of cloth, but in the confidence
              of the housekeeping heads and procurement managers who never have
              to think twice about the linen on the bed.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand-red"
            >
              Our Story
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
