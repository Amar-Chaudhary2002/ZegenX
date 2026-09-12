import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import WorkPage from "./pages/WorkPage";
import IndustryPage from "./pages/IndustryPage";
import InsightsPage from "./pages/InsightsPage";
import BlogPostPage from "./pages/BlogPostPage";
import TermsPage from "./pages/TermsPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";

import ContactPage from "./components/sections/ContactPage";
import AboutPage from "./components/sections/AboutPage";

import ScrollToTop from "./components/ScrollToTop";
import Layout from "./components/layout/Layout";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        {/* Shared Navbar + Footer */}
        <Route element={<Layout />}>
          {/* Homepage */}
          <Route path="/" element={<Home />} />

          {/* Main pages */}
          <Route path="/our-story" element={<AboutPage />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="/work" element={<WorkPage />} />

          <Route path="/industry" element={<IndustryPage />} />

          <Route path="/insights" element={<InsightsPage />} />

          {/* Dynamic insight/blog pages */}
          <Route path="/insights/:slug" element={<BlogPostPage />} />

          {/* Dynamic service pages */}
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
        </Route>

        {/* Legal pages */}
        <Route path="/terms-and-conditions" element={<TermsPage />} />

        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
