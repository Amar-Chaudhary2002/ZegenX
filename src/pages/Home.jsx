// import Hero from "../components/sections/Hero";
// import BrandSection from "../components/sections/BrandSection";
// import ServicesSection from "../components/sections/ServicesSection";
// import AdvantagesSection from "../components/sections/AdvantagesSection";
// import TestimonialsSection from "../components/sections/TestimonialsSection";
// import FaqSection from "../components/sections/FaqSection";
// import WorkSection from "../components/sections/WorkSection";

// export default function Home() {
//   return (
//     <>
//       <Hero />
//       <BrandSection />
//       <ServicesSection />
//       <AdvantagesSection />
//       <TestimonialsSection />
//       <FaqSection />
//     </>
//   );
// }

import Hero from "../components/sections/Hero";
import BrandSection from "../components/sections/BrandSection";
import ServicesSection from "../components/sections/ServicesSection";
import AdvantagesSection from "../components/sections/AdvantagesSection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import FaqSection from "../components/sections/FaqSection";
import WorkSection from "../components/sections/WorkSection";
import SEO from "../components/SEO";
import { pageSeo } from "../data/pageSeo";

const seo = pageSeo.home;

export default function Home() {
  return (
    <>
      <SEO title={seo.title} description={seo.description} path={seo.path} />

      <Hero />
      <BrandSection />
      <ServicesSection />
      <AdvantagesSection />
      <TestimonialsSection />
      <FaqSection />
    </>
  );
}
