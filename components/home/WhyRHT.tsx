import { Check } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';

const pillars = [
  {
    title: 'Consistent Supply',
    body: 'Reliable delivery windows and buffer stock on core lines, so your par levels never slip.',
  },
  {
    title: 'Tested Durability',
    body: 'Every product is proven against the commercial wash cycle before it reaches your floor.',
  },
  {
    title: 'KSA-Based Service',
    body: 'A local team you can reach — no time-zone lag between a question and an answer.',
  },
  {
    title: 'Custom Programs',
    body: 'Tailored specifications, sizing and branding for single properties or full portfolios.',
  },
];

export function WhyRHT() {
  return (
    <section className="bg-brand-cream py-20 lg:py-28">
      <div className="container-tight">
        <Reveal>
          <p className="label-eyebrow">Why RHT</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl text-brand-charcoal sm:text-4xl">
            Why procurement teams choose RHT.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="flex gap-4 border-t border-brand-charcoal/15 pt-6">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-brand-charcoal text-white">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-brand-charcoal">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-charcoal/70">
                    {p.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
