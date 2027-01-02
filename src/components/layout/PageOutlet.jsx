import { Component, Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";

import ScrollToTop from "../ScrollToTop";

// Shown instead of a blank site when a page's code cannot be downloaded.
class PageErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main className="min-h-screen px-6 pb-24 pt-[calc(var(--navbar-height)+1.25rem)] text-center">
        <h1 className="mb-4 text-3xl font-semibold">
          This page could not be loaded
        </h1>
        <p className="mb-6 text-gray-500">
          Please check your connection and try again.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="cursor-pointer text-[#2E7BEE] underline"
        >
          Try again
        </button>
      </main>
    );
  }
}

// The current page. Its code loads when it is opened; the space keeps the
// footer off screen until then.
export default function PageOutlet() {
  const { pathname } = useLocation();

  return (
    <PageErrorBoundary key={pathname}>
      <Suspense fallback={<div className="min-h-screen" />}>
        <ScrollToTop />
        <Outlet />
      </Suspense>
    </PageErrorBoundary>
  );
}
