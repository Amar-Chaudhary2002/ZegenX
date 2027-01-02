// Shared layout and colours for the home, Our Story and Industry pages.

export const CONTAINER = "mx-auto max-w-7xl";
export const GUTTER = "px-5 sm:px-8 md:px-14 lg:px-20";

// About 70 characters a line at 16px.
export const MEASURE = "max-w-[55ch]";

export const HEADING_STYLE = {
  fontWeight: 400,
  fontSize: "clamp(28px, 4vw, 40px)",
  lineHeight: 1.15,
  letterSpacing: "-0.015em",
};

export const TONES = {
  light: {
    section: "bg-white",
    heading: "text-black",
    body: "text-[#4B4B57]",
    accent: "text-[#6B3FC0]",
    card: "border-[#23004F]/10 bg-[#F7F4FC]",
    line: "border-[#23004F]/20",
    focus: "focus-visible:outline-[#23004F]",
  },
  dark: {
    section: "bg-[#23004F]",
    heading: "text-white",
    body: "text-white/80",
    accent: "text-[#E7B24C]",
    card: "border-white/15 bg-white/6",
    line: "border-white/25",
    focus: "focus-visible:outline-white",
  },
};

export const BUTTON =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-3";

// Heroes are dark, so the next section starts light and they alternate.
export const toneAt = (index) => (index % 2 === 0 ? "light" : "dark");
