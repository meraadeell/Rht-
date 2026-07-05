import type { Metadata } from 'next';
import Link from 'next/link';
import { Quote } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Reveal } from '@/components/ui/reveal';
import { Button } from '@/components/ui/button';
import {
  caseStudies,
  featuredClients,
  allClients,
  clientCount,
} from '@/lib/clients';

export const metadata: Metadata = {
  title: 'Clients',
  description:
    'RHT — Beyond Linen supplies 200+ hotels across Saudi Arabia and the GCC, including Le Meridien, Mövenpick, Sheraton, Ramada and Courtyard by Marriott.',
};

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Clients"
        title={`Trusted by ${clientCount}+ properties across KSA and the GCC.`}
        intro="From international flags to regional groups, procurement teams return to RHT because the linen is one thing they never have to worry about."
      />

      {/* Featured logo wall */}
      <section className="border-b border-brand-charcoal/10 bg-white py-16">
        <div className="container-tight">
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-brand-charcoal/10 bg-brand-charcoal/10 sm:grid-cols-3 lg:grid-cols-6">
            {featuredClients.map((c) => (
              <div
                key={c.name}
                className="group flex h-28 items-center justify-center bg-white px-4 text-center"
              >
                <span className="font-serif text-lg text-brand-charcoal/40 transition-colors group-hover:text-brand-red">
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="bg-brand-cream py-20">
        <div className="container-tight">
          <Reveal>
            <p className="label-eyebrow">In Their Words</p>
            <h2 className="mt-3 font-serif text-3xl text-brand-charcoal sm:text-4xl">
              What partners say.
            </h2>
          </Reveal>
          <div className="mt-12 space-y-6">
            {caseStudies.map((cs, i) => (
              <Reveal key={cs.client} delay={i * 0.08}>
                <figure className="grid gap-6 border border-brand-charcoal/10 bg-white p-8 md:grid-cols-[1fr_2fr] md:gap-10 md:p-10">
                  <div>
                    <Quote className="h-8 w-8 text-brand-red" />
                    <p className="mt-4 font-serif text-2xl text-brand-charcoal">
                      {cs.client}
                    </p>
                    <p className="mt-1 text-sm text-brand-charcoal/60">
                      {cs.location}
                    </p>
                    <p className="mt-4 text-xs uppercase tracking-widest text-brand-charcoal/50">
                      {cs.scope}
                    </p>
                  </div>
                  <blockquote className="flex flex-col justify-center">
                    <p className="text-lg leading-relaxed text-brand-charcoal/85">
                      “{cs.quote}”
                    </p>
                    <figcaption className="mt-4 text-sm text-brand-charcoal/60">
                      — {cs.attribution}, {cs.client}
                    </figcaption>
                  </blockquote>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full roster */}
      <section className="container-tight py-20">
        <Reveal>
          <p className="label-eyebrow">The Roster</p>
          <h2 className="mt-3 font-serif text-3xl text-brand-charcoal sm:text-4xl">
            A selection of properties we supply.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {allClients.map((c) => (
              <div
                key={c.name}
                className="border-b border-brand-charcoal/10 py-2.5 text-sm text-brand-charcoal/70"
              >
                {c.name}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="bg-brand-maroon py-16 text-center text-white">
        <div className="container-tight">
          <h2 className="font-serif text-3xl sm:text-4xl">
            Join the properties that trust RHT.
          </h2>
          <div className="mt-8">
            <Button asChild variant="light" size="lg">
              <Link href="/contact">Request a Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
