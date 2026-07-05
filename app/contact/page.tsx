import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { QuoteRequestForm } from '@/components/forms/QuoteRequestForm';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Request a tailored quote from RHT — Beyond Linen. A hospitality textiles specialist will respond within 24 hours.',
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Request a quote."
        intro="Tell us about your property and program. A specialist will reach out within 24 hours — no obligation, no pressure."
      />

      <section className="container-tight grid gap-14 py-16 lg:grid-cols-[1fr_340px] lg:gap-20">
        <div>
          <QuoteRequestForm />
        </div>

        <aside className="space-y-10">
          <div>
            <h2 className="font-serif text-2xl text-brand-charcoal">
              Showroom & Head Office
            </h2>
            <ul className="mt-6 space-y-5 text-sm text-brand-charcoal/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <span>{siteConfig.contact.addressLines.join(', ')}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                  className="hover:text-brand-red"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-brand-red"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <span>Sunday – Thursday, 9:00 – 18:00 AST</span>
              </li>
            </ul>
          </div>

          <div className="border border-brand-charcoal/10 bg-brand-cream p-6">
            <h3 className="font-serif text-xl text-brand-charcoal">
              Serving KSA & the GCC
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-charcoal/70">
              From single properties to multi-site portfolios, our team
              coordinates supply and service across the Kingdom and the wider
              Gulf.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
