import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls the window to the top on every route change and after a refresh.
// A URL with a #hash goes to that section instead.
// PageOutlet renders this beside the page, so the page is there when it runs.
// useLayoutEffect runs synchronously before the browser paints,
// so there is no visible "jump" — the new page simply renders at the top.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  // Browsers return to the old scroll position after a refresh. Turn that off.
  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));

    if (!target) {
      window.scrollTo(0, 0);
      return;
    }

    target.scrollIntoView();

    // Web fonts can change the height of the text above once they load. Line
    // the section up again, unless the visitor has already scrolled.
    const { scrollY } = window;
    document.fonts.ready.then(() => {
      if (window.scrollY === scrollY) target.scrollIntoView();
    });
  }, [pathname, hash]);

  return null;
}
