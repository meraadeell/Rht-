import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Reveal } from '@/components/ui/reveal';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Quality',
  description:
    'How RHT — Beyond Linen makes textiles that last: 100% Pakistani cotton, GSM 250–1120g, industrial wash testing and clinical-grade healthcare standards.',
};

const materials = [
  {
    title: '100% Pakistani Cotton',
    body: 'Long-staple cotton spun for a soft hand and high tensile strength, giving our textiles both comfort and a long working life.',
  },
  {
    title: 'Pure White Standard',
    body: 'Every product is pure white — no colour borders — with the single exception of our bath mats, which offer an optional colour border.',
  },
  {
    title: 'GSM 250 – 1120g',
    body: 'A calibrated weight for every touchpoint, from a featherlight 450 GSM face towel to a 1120 GSM flagship bath sheet.',
  },
];

const tests = [
  'Industrial wash cycle testing at up to 90°C',
  'Shrinkage measured and controlled across production lots',
  'Colour-fastness and whiteness retention over repeated laundering',
  'Tensile and tear-strength verification on woven goods',
  'Absorbency and drying-rate checks on terry products',
  'Barrier-laundry and thermal-disinfection compatibility for healthcare lines',
];

export default function QualityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Quality"
        title="Engineered for the commercial laundry."
        intro="Luxury a guest can feel, durability a procurement team can count on. Here is how we build textiles that hold their standard, wash after wash."
      />

      {/* Materials */}
      <section className="container-tight py-20">
        <div className="grid gap-3 md:grid-cols-3 md:gap-8">
          {materials.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08}>
              <div className="h-full border-t border-brand-red/30 pt-6">
                <h2 className="font-serif text-2xl text-brand-charcoal">
                  {m.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-charcoal/70">
                  {m.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Manufacturing split */}
      <section className="bg-brand-cream py-20">
        <div className="container-tight grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden bg-white">
              <Image
                src="https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?auto=format&fit=crop&w=1200&q=80"
                alt="Textile manufacturing and quality control"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <p className="label-eyebrow">Manufacturing</p>
              <h2 className="mt-3 font-serif text-3xl text-brand-charcoal sm:text-4xl">
                From fibre to finished good.
              </h2>
              <p className="mt-6 leading-relaxed text-brand-charcoal/75">
                We control the process from yarn selection through weaving,
                finishing and packing. That vertical oversight is what lets us
                promise consistency — the same weight, the same white, the same
                hand, order after order.
              </p>
              <p className="mt-4 leading-relaxed text-brand-charcoal/75">
                Reinforced hems, double-turned edges and dense pile
                constructions are chosen not for the showroom, but for the
                realities of a busy property and an unforgiving laundry cycle.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testing */}
      <section className="container-tight py-20">
        <Reveal>
          <p className="label-eyebrow">Testing & Standards</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl text-brand-charcoal sm:text-4xl">
            Proven before it reaches your floor.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {tests.map((t, i) => (
            <Reveal key={t} delay={(i % 2) * 0.06}>
              <div className="flex gap-3 border-b border-brand-charcoal/10 py-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-brand-charcoal text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm text-brand-charcoal/80">{t}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-brand-maroon py-16 text-center text-white">
        <div className="container-tight">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Request a sample or a full spec sheet.
          </h2>
          <div className="mt-8">
            <Button asChild variant="light" size="lg">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
