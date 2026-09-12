import InsightsSection from "../components/sections/InsightsSection";
import SEO from "../components/SEO";

export default function InsightsPage() {
  return (
    <>
      <SEO
        title="Insights & Digital Technology Articles | ZeGenX"
        description="Explore ZeGenX insights on web development, AI, software development, UI/UX design, SEO, digital marketing, technology trends, and digital solutions."
        path="/insights"
        breadcrumbs={[
          {
            name: "Home",
            path: "/",
          },
          {
            name: "Insights",
            path: "/insights",
          },
        ]}
      />

      <InsightsSection />
    </>
  );
}
