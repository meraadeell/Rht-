import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const trust = ['Le Meridien', 'Mövenpick', 'Sheraton', 'Marriott', 'Anjum'];

export function Hero() {
  return (
    <section className="relative min-h-[86vh] w-full overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=2000&q=80"
        alt="Crisp white linen draped across a luxury hotel bed"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/70 via-brand-charcoal/40 to-transparent" />

      <div className="container-tight relative flex min-h-[86vh] flex-col justify-center py-24">
        <div className="max-w-2xl">
          <p className="label-eyebrow text-white/80">
            Hospitality Textiles · Est. 1992
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            Beyond Linen.
            <br />
            Built for Hospitality.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Premium textiles trusted by 200+ hotels across Saudi Arabia since
            1992.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact">Request a Quote</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="border-white/40 text-white hover:border-white hover:text-white"
            >
              <Link href="/products">Explore Products</Link>
            </Button>
          </div>
        </div>

        <div className="mt-16 border-t border-white/20 pt-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-widest text-white/70">
            {trust.map((name, i) => (
              <span key={name} className="flex items-center gap-6">
                {name}
                {i < trust.length - 1 && (
                  <span className="text-white/30">·</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
