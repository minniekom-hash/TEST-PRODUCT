import Hero from '@/components/Hero';
import Products from '@/components/Products';
import Features from '@/components/Features';
import Story from '@/components/Story';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Products />
      <Features />
      <Story />
      <Testimonials />
      <CTA />
    </>
  );
}