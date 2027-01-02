import IndustrySection from "../components/sections/IndustrySection";
import SEO from "../components/SEO";

export default function IndustryPage() {
  return (
    <>
      <SEO
        title="Industries We Serve | ZeGenX Solutions"
        description="See how ZeGenX can help healthcare, education, retail, logistics, real estate and manufacturing businesses with websites, apps and custom software."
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
    </>
  );
}
