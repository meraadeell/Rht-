export const siteConfig = {
  name: 'RHT — Beyond Linen',
  shortName: 'RHT',
  tagline: 'Beyond Linen',
  established: '1992',
  description:
    'Premium hospitality textiles trusted by 200+ hotels across Saudi Arabia since 1992. Bed linen, bath, amenities, apparel and healthcare textiles in 100% Pakistani cotton.',
  url: 'https://rht-beyond-linen.example.com',
  contact: {
    phone: '+966 11 000 0000',
    email: 'quotes@rht-beyondlinen.com',
    addressLines: [
      'RHT Textiles',
      'Industrial City, Riyadh',
      'Kingdom of Saudi Arabia',
    ],
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/rht-beyond-linen',
    instagram: 'https://www.instagram.com/rht.beyondlinen',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Clients', href: '/clients' },
  { label: 'Quality', href: '/quality' },
  { label: 'Contact', href: '/contact' },
] as const;
