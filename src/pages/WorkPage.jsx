import {
  WorkHero,
  WorkServices,
  WorkCallBanner,
  WorkStyles,
} from "../components/sections/WorkSection";
import ClientWorkSection from "../components/sections/ClientWorkSection";

export default function WorkPage() {
  return (
    <>
      <WorkStyles />
      <WorkHero />
      <ClientWorkSection />
      <WorkServices />
      <WorkCallBanner />
    </>
  );
}
