import { useEffect } from "react";

// Browsers return to the old scroll position after a refresh. Pages that use
// this open from the top instead.
export default function useOpenFromTop() {
  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);
}
