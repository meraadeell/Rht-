import { featuredClients } from '@/lib/clients';
import { Reveal } from '@/components/ui/reveal';

export function ClientLogos() {
  return (
    <section className="border-y border-brand-charcoal/10 bg-brand-cream py-20 lg:py-24">
      <div className="container-tight">
        <Reveal>
          <div className="text-center">
            <p className="label-eyebrow">Trusted By</p>
            <h2 className="mt-3 font-serif text-3xl text-brand-charcoal sm:text-4xl">
              200+ properties across KSA and the GCC.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-brand-charcoal/10 bg-brand-charcoal/10 sm:grid-cols-3 lg:grid-cols-6">
            {featuredClients.map((client) => (
              <div
                key={client.name}
                className="group flex h-28 items-center justify-center bg-brand-cream px-4 text-center"
              >
                <span className="font-serif text-lg text-brand-charcoal/40 transition-colors duration-300 group-hover:text-brand-red">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
