import { lazy } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";


import SEO from "./components/SEO";
import Layout from "./components/layout/Layout";
import PageOutlet from "./components/layout/PageOutlet";

// Each page's code loads when the page is opened.
const Home = lazy(() => import("./pages/Home"));
const WorkPage = lazy(() => import("./pages/WorkPage"));
const IndustryPage = lazy(() => import("./pages/IndustryPage"));
const InsightsPage = lazy(() => import("./pages/InsightsPage"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const TermsPage = lazy(() => import("./pages/TermsPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));
const ContactPage = lazy(() => import("./components/sections/ContactPage"));
const AboutPage = lazy(() => import("./components/sections/AboutPage"));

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
        <Route element={<PageOutlet />}>
          <Route path="/terms-and-conditions" element={<TermsPage />} />

          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
