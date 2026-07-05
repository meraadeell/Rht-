import { Leaf, Layers, Droplets } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';

const pillars = [
  {
    icon: Leaf,
    title: '100% Pakistani Cotton',
    body: 'Long-staple cotton, spun for softness and strength. Pure white throughout, with no colour borders save for our bath mats.',
  },
  {
    icon: Layers,
    title: 'GSM 250 – 1120g',
    body: 'A weight for every touchpoint — from a featherlight face towel to a 1120 GSM bath sheet that reads as pure luxury.',
  },
  {
    icon: Droplets,
    title: 'Industrial Wash Tested',
    body: 'Engineered for the commercial laundry. Consistent colour, minimal shrinkage, and durability measured in hundreds of cycles.',
  },
];

export function Standard() {
  return (
    <section className="border-b border-brand-charcoal/10 bg-white py-20 lg:py-28">
      <div className="container-tight">
        <Reveal>
          <p className="label-eyebrow">The RHT Standard</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl text-brand-charcoal sm:text-4xl">
            Three commitments in every thread.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="border-t border-brand-red/30 pt-6">
                <p.icon
                  className="h-7 w-7 text-brand-red"
                  strokeWidth={1.25}
                />
                <h3 className="mt-5 font-serif text-2xl text-brand-charcoal">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-charcoal/70">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
