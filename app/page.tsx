import { Hero } from '@/components/home/Hero';
import { Standard } from '@/components/home/Standard';
import { Categories } from '@/components/home/Categories';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { ClientLogos } from '@/components/home/ClientLogos';
import { Heritage } from '@/components/home/Heritage';
import { WhyRHT } from '@/components/home/WhyRHT';
import { LeadCTA } from '@/components/home/LeadCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Standard />
      <Categories />
      <FeaturedProducts />
      <ClientLogos />
      <Heritage />
      <WhyRHT />
      <LeadCTA />
    </>
  );
}
