import Hero from "../components/sections/Hero";
import BrandSection from "../components/sections/BrandSection";
import ServicesSection from "../components/sections/ServicesSection";
import AdvantagesSection from "../components/sections/AdvantagesSection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import EngagementSection from "../components/sections/EngagementSection";
import FaqSection from "../components/sections/FaqSection";

import SEO from "../components/SEO";
import { pageSeo } from "../data/pageSeo";

const seo = pageSeo.home;

export default function Home() {
  return (
    <>
      {/* ======================================================
          HOMEPAGE SEO
          ====================================================== */}

      <SEO title={seo.title} description={seo.description} path={seo.path} />

      {/* ======================================================
          HOMEPAGE CONTENT
          ====================================================== */}

      <Hero />

      <BrandSection />

      <ServicesSection />

      <AdvantagesSection />

      <EngagementSection className="bg-[#F7F4FC]" />

      <TestimonialsSection />

      <FaqSection />
    </>
  );
}
