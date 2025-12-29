import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import LocationSection from "@/components/LocationSection"; // <--- Nuevo
import Footer from "@/components/Footer";                   // <--- Nuevo

export default function Home() {
  return (
    <main className="bg-[#1a1a1a]">
      <Hero />
      <MenuSection />
      <LocationSection />
      <Footer />
    </main>
  );
}