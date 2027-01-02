import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import App from "./App.jsx";

// After a new version is published, a tab that is still open asks for files that
// no longer exist. Reload once to get the new version.
window.addEventListener("vite:preloadError", () => {
  const key = "zx-reloaded-at";
  try {
    if (Date.now() - Number(sessionStorage.getItem(key)) < 30_000) return;
    sessionStorage.setItem(key, String(Date.now()));
  } catch {
    return; // Storage is blocked, so a reload could repeat forever.
  }
  if (navigator.onLine) window.location.reload();
});

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('ZeGenX: React root element "#root" was not found.');
}

createRoot(rootElement).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
);
