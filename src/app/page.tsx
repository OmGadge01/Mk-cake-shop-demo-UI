import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import FeaturesSection from "@/components/features-section";
import ProductsSection from "@/components/products-section";
import TestimonialsSection from "@/components/testimonials-section";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen overflow-x-hidden bg-[#FFFBF5]">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section id="home" className="w-full">
        <HeroSection />
      </section>

      {/* FEATURES */}
      <section id="features" className="w-full">
        <FeaturesSection />
      </section>

      {/* PRODUCTS */}
      <section id="products" className="w-full">
        <ProductsSection />
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="w-full">
        <TestimonialsSection />
      </section>

      {/* FOOTER (also acts as contact section) */}
      <section id="contact" className="w-full">
        <Footer />
      </section>

    </main>
  );
}