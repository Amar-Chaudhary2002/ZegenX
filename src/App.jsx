import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
import WorkPage from "./pages/WorkPage";
import IndustryPage from "./pages/IndustryPage";
import InsightsPage from "./pages/InsightsPage";
import BlogPostPage from "./pages/BlogPostPage";
import TermsPage from "./pages/TermsPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";

import ContactPage from "./components/sections/ContactPage";
import AboutPage from "./components/sections/AboutPage";

import SEO from "./components/SEO";
import ScrollToTop from "./components/ScrollToTop";
import Layout from "./components/layout/Layout";

// Unknown URLs get a noindex "not found" page.
function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <>
      <SEO
        title="Page Not Found | ZeGenX Solutions"
        description="The page you are looking for could not be found."
        path={pathname}
        noindex
      />

      <main className="w-full pb-24 pt-[calc(var(--navbar-height)+1.25rem)] text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h1 className="mb-4 text-3xl font-semibold">Page Not Found</h1>

          <p className="mb-6 text-gray-500">
            Sorry, we couldn&apos;t find the page you&apos;re looking for.
          </p>

          <Link to="/" className="text-[#2E7BEE] underline">
            Back to Home
          </Link>
        </div>
      </main>
    </>
  );
}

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

          {/* All services, then one page for each */}
          <Route path="/services" element={<ServicesPage />} />

          <Route path="/services/:slug" element={<ServiceDetailPage />} />

          {/* Any unknown URL gets a noindex 404 page */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Legal pages */}
        <Route path="/terms-and-conditions" element={<TermsPage />} />

        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
