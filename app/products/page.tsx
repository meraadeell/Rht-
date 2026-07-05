import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { ProductCatalog } from '@/components/products/ProductCatalog';
import { products, allMaterials, allSizes } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'The full RHT catalogue — bed linen, bath, amenities, apparel and healthcare textiles in 100% Pakistani cotton. Filter by category, GSM, material and size.',
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Catalogue"
        title="Every textile a property needs, in one pure-white standard."
        intro="From a 1120 GSM bath sheet to clinical ward linen — browse the full range and filter to exactly what your program requires."
      />
      <ProductCatalog
        products={products}
        materials={allMaterials}
        sizes={allSizes}
      />
    </>
  );
}
