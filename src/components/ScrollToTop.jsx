import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls the window to the top on every route change.
// useLayoutEffect runs synchronously before the browser paints,
// so there is no visible "jump" — the new page simply renders at the top.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
