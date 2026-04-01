import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import PromoSection from "@/src/features/product/components/PromoSection";
import ProductSection from "@/src/features/product/components/ProductSection";
import TrustSection from "@/src/components/TrustSection";
import Footer from "@/src/components/Footer";
import FloatingCTA from "@/src/components/FloatingCTA";
import { getProducts } from "@/src/features/product/api/getProducts";

export default async function HomePage() {
  const { products, totalPages } = await getProducts(1); 

  return (
    <>
      <Navbar />
      <Hero />
      <PromoSection products={products} />
      <ProductSection 
      initialProducts={products} 
      initialTotalPages={totalPages} />
      <TrustSection />
      <Footer />
      <FloatingCTA />
    </>
  );
}
