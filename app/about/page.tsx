import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/layout/PageHeader';
import { Reveal } from '@/components/ui/reveal';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Since 1992, RHT — Beyond Linen has supplied premium hospitality textiles to hotels across Saudi Arabia and the GCC. Our story, mission and craftsmanship.',
};

const milestones = [
  { year: '1992', label: 'RHT is founded, supplying linen to the Kingdom’s growing hospitality sector.' },
  { year: '2004', label: 'Expansion into bath, amenities and apparel — a full-property offering.' },
  { year: '2015', label: 'Healthcare textiles division launched to clinical hygiene standards.' },
  { year: 'Today', label: 'Trusted by 200+ properties across KSA and the GCC.' },
];

const values = [
  {
    title: 'Consistency',
    body: 'A pure white that holds true from the first delivery to the five-hundredth wash — no lot-to-lot drift.',
  },
  {
    title: 'Craftsmanship',
    body: 'Long-staple Pakistani cotton, woven and finished with an obsessive attention to hand and durability.',
  },
  {
    title: 'Partnership',
    body: 'We think in programs, not orders — building supply that flexes with your property over years, not seasons.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="Since 1992, we have woven trust into every thread."
        intro="RHT — Beyond Linen began with a single conviction: that hospitality linen should be something a property never has to think about. Three decades on, that conviction still runs through everything we make."
      />

      <section className="container-tight grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-brand-cream">
            <Image
              src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1200&q=80"
              alt="Textile craftsmanship and folded white linen"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div>
            <p className="label-eyebrow">The Mission</p>
            <h2 className="mt-3 font-serif text-3xl text-brand-charcoal sm:text-4xl">
              Linen a property never has to think about.
            </h2>
            <p className="mt-6 leading-relaxed text-brand-charcoal/75">
              A great stay is built from a thousand details the guest never
              consciously notices — and the linen is the closest of them all.
              It is the last thing a guest touches before sleep and the first
              they feel in the morning.
            </p>
            <p className="mt-4 leading-relaxed text-brand-charcoal/75">
              Our work is to make that touchpoint effortless for the teams
              behind it. That means textiles engineered for the commercial
              laundry, supply that arrives when promised, and a pure-white
              standard that never wavers.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-brand-cream py-20">
        <div className="container-tight">
          <Reveal>
            <p className="label-eyebrow">Milestones</p>
            <h2 className="mt-3 font-serif text-3xl text-brand-charcoal sm:text-4xl">
              Three decades of hospitality supply.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.08}>
                <div className="border-t border-brand-red/30 pt-5">
                  <p className="font-serif text-4xl text-brand-red">{m.year}</p>
                  <p className="mt-3 text-sm leading-relaxed text-brand-charcoal/70">
                    {m.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-tight py-20">
        <Reveal>
          <p className="label-eyebrow">What Guides Us</p>
          <h2 className="mt-3 font-serif text-3xl text-brand-charcoal sm:text-4xl">
            The values behind the cloth.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <h3 className="font-serif text-2xl text-brand-charcoal">
                {v.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-charcoal/70">
                {v.body}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div className="mt-14">
            <Button asChild size="lg">
              <Link href="/contact">Work With Us</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
