// src/pages/Home.jsx
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import BrandSection from "../components/sections/BrandSection";
import ServicesSection from "../components/sections/ServicesSection";
import AdvantagesSection from "../components/sections/AdvantagesSection";
import CTASection from "../components/sections/CTASection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import FaqSection from "../components/sections/FaqSection";
import CaseStudiesSection from "../components/sections/CaseStudiesSection";
import WorkSection from "../components/sections/WorkSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BrandSection />
      <ServicesSection />
      <WorkSection />
      <AdvantagesSection />
      <CTASection />
      <TestimonialsSection />
      <FaqSection />
      <CaseStudiesSection />
      <Footer />
    </>
  );
}
