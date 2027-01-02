import {
  WorkHero,
  WorkServices,
  WorkCallBanner,
  WorkStyles,
} from "../components/sections/WorkSection";
import SEO from "../components/SEO";
import ClientWorkSection from "../components/sections/ClientWorkSection";

export default function WorkPage() {
  return (
    <>
      <SEO
        title="Our Work | ZeGenX Solutions"
        description="See apps and websites ZeGenX has built for clients and for ourselves, with screenshots and a short look at what each project does."
        path="/work"
      />
      <WorkStyles />
      <WorkHero />
      <ClientWorkSection />
      <WorkServices />
      <WorkCallBanner />
    </>
  );
}
