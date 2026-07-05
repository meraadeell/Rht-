import { Reveal } from '@/components/ui/reveal';

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="border-b border-brand-charcoal/10 bg-brand-cream py-16 lg:py-20">
      <div className="container-tight">
        <Reveal>
          <p className="label-eyebrow">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight text-brand-charcoal sm:text-5xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-charcoal/70">
              {intro}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
