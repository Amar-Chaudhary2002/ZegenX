// src/pages/Home.jsx
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import BrandSection from "../components/sections/BrandSection";
import ServicesSection from "../components/sections/ServicesSection";
import AdvantagesSection from "../components/sections/AdvantagesSection";
import CTASection from "../components/sections/CTASection";
import TestimonialsSection from "../components/sections/TestimonialsSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BrandSection />
      <ServicesSection />
      <AdvantagesSection />
      <CTASection />
      <TestimonialsSection />
      <Footer />
    </>
  );
}
