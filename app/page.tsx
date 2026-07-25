import Hero from "@/components/Hero";
import ProductsGrid from "@/components/ProductsGrid";
import DecksSlider from "@/components/DecksSlider";
import Testimonials from "@/components/Testimonials";
import { getProducts, getDeckPreviews, getTestimonials } from "@/lib/data";

export default async function HomePage() {
  const [products, decks, testimonials] = await Promise.all([
    getProducts(),
    getDeckPreviews(),
    getTestimonials(),
  ]);

  return (
    <>
      <Hero />
      <ProductsGrid products={products} />
      <DecksSlider decks={decks} />
      <Testimonials testimonials={testimonials} />
    </>
  );
}
