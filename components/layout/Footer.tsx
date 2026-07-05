import Link from 'next/link';
import { Linkedin, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { Logo } from './Logo';
import { siteConfig } from '@/lib/site';
import { CATEGORIES } from '@/lib/products';

const columns = [
  {
    title: 'Products',
    links: [
      { label: 'All Products', href: '/products' },
      ...CATEGORIES.map((c) => ({
        label: c.name,
        href: `/products/${c.slug}`,
      })),
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Clients', href: '/clients' },
      { label: 'Quality', href: '/quality' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Request a Quote', href: '/contact' },
      { label: 'Product Catalog', href: '/products' },
      { label: 'Quality Standards', href: '/quality' },
      { label: 'Case Studies', href: '/clients' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-brand-charcoal/10 bg-brand-charcoal text-white/80">
      <div className="container-tight py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              Premium hospitality textiles, woven in 100% Pakistani cotton and
              trusted by 200+ hotels across Saudi Arabia and the GCC since 1992.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RHT on LinkedIn"
                className="text-white/60 transition-colors hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RHT on Instagram"
                className="text-white/60 transition-colors hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-sans text-xs uppercase tracking-widest text-white/50">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-brand-red"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-4 border-t border-white/10 pt-8 text-sm text-white/60 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
            <span>{siteConfig.contact.addressLines.join(', ')}</span>
          </div>
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-3 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4 shrink-0 text-brand-red" />
            {siteConfig.contact.phone}
          </a>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="flex items-center gap-3 transition-colors hover:text-white"
          >
            <Mail className="h-4 w-4 shrink-0 text-brand-red" />
            {siteConfig.contact.email}
          </a>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-serif text-lg text-white/50" dir="rtl" lang="ar">
            رهت<span className="text-brand-red">.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
