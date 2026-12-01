import { usePageMeta } from '../hooks/usePageMeta';
import HeroSection from '../sections/HeroSection';
import AboutStatementSection from '../sections/AboutStatementSection';
import WhyUsSection from '../sections/WhyUsSection';
import ProductsSection from '../sections/ProductsSection';
import NumbersSection from '../sections/NumbersSection';
import StoriesSection from '../sections/StoriesSection';
import GallerySection from '../sections/GallerySection';
import FranchiseBandSection from '../sections/FranchiseBandSection';
import ContactPreviewSection from '../sections/ContactPreviewSection';

export default function HomePage() {
  usePageMeta(
    'Coffeeshop Company® India — Viennese Coffeehouse Culture & Franchise',
    'Handcrafted Viennese coffee recipes, self-roasted highland Arabica, and turnkey coffeehouse franchise opportunities across India.'
  );

  return (
    <main>
      <HeroSection />
      <AboutStatementSection />
      <WhyUsSection />
      <ProductsSection />
      <NumbersSection />
      <StoriesSection />
      <GallerySection />
      <FranchiseBandSection />
      <ContactPreviewSection />
    </main>
  );
}
