import Hero from "@/components/Hero";
import ProductsGrid from "@/components/ProductsGrid";
import DecksSlider from "@/components/DecksSlider";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductsGrid />
      <DecksSlider />
      <Testimonials />
    </>
  );
}
