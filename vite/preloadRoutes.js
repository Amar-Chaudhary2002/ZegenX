// Vite plugin that lets the browser fetch the opened page's code straight away,
// together with the main code. Without it, the page's code is only requested
// after the main code has loaded and run.

// Keep these in step with the routes in src/App.jsx. A route that is missing
// here still works; it just loads a little later. "*" stands for the last part.
const ROUTES = {
  "/": "src/pages/Home.jsx",
  "/our-story": "src/components/sections/AboutPage.jsx",
  "/contact": "src/components/sections/ContactPage.jsx",
  "/work": "src/pages/WorkPage.jsx",
  "/industry": "src/pages/IndustryPage.jsx",
  "/insights": "src/pages/InsightsPage.jsx",
  "/insights/*": "src/pages/BlogPostPage.jsx",
  "/services": "src/pages/ServicesPage.jsx",
  "/services/*": "src/pages/ServiceDetailPage.jsx",
};

// Runs in the browser.
function preload(routes) {
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const files = routes[path] || routes[path.replace(/[^/]+$/, "*")] || [];

  files.forEach((file) => {
    const link = document.createElement("link");
    link.rel = "modulepreload";
    link.href = `/${file}`;
    document.head.append(link);
  });
}

export default function preloadRoutes() {
  return {
    name: "preload-routes",
    apply: "build",

    transformIndexHtml: {
      order: "post",
      handler(html, { bundle, path }) {
        if (path !== "/index.html") return html;

        const chunks = Object.values(bundle).filter(
          (item) => item.type === "chunk",
        );

        // A page's own file and everything it imports, except what the HTML
        // already loads.
        const addFiles = (file, files) => {
          if (files.has(file) || html.includes(file)) return files;
          files.add(file);
          bundle[file].imports.forEach((item) => addFiles(item, files));
          return files;
        };

        const routes = Object.fromEntries(
          Object.entries(ROUTES).map(([route, source]) => {
            const chunk = chunks.find((item) =>
              item.facadeModuleId?.endsWith(`/${source}`),
            );
            if (!chunk) throw new Error(`preload-routes: ${source} not found`);
            return [route, [...addFiles(chunk.fileName, new Set())]];
          }),
        );

        return {
          html,
          tags: [
            {
              tag: "script",
              children: `(${preload})(${JSON.stringify(routes)})`,
              injectTo: "head",
            },
          ],
        };
      },
    },
  };
}
