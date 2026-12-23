import IndustrySection from "../components/sections/IndustrySection";
import SectorSection from "../components/sections/SectorSection";
import SEO from "../components/SEO";

export default function IndustryPage() {
  return (
    <>
      <SEO
        title="Technology & Digital Solutions Industry | ZeGenX"
        description="Explore how ZeGenX uses technology, digital solutions, innovation, data-driven thinking, and customer-first design to help businesses adapt and grow."
        path="/industry"
        breadcrumbs={[
          {
            name: "Home",
            path: "/",
          },
          {
            name: "Industry",
            path: "/industry",
          },
        ]}
      />
      <IndustrySection />
      <SectorSection />
    </>
  );
}
