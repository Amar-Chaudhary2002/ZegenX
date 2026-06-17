// import Navbar from "./components/layout/Navbar";
// import Footer from "./components/layout/Footer";
// import Hero from "./components/sections/Hero";
// import BrandSection from "./components/sections/BrandSection";
// import ServicesSection from "./components/sections/ServicesSection";
// import AdvantagesSection from "./components/sections/AdvantagesSection";
// import CTASection from "./components/sections/CTASection";
// import TestimonialsSection from "./components/sections/TestimonialsSection";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <BrandSection />
//       <ServicesSection />
//       <AdvantagesSection />
//       <CTASection />
//       <TestimonialsSection />
//       <Footer />
//     </>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ContactPage from "./components/sections/ContactPage";
import AboutPage from "./components/sections/AboutPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/our-story" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
