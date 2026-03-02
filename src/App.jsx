import { DrugProvider } from "./context/DrugContext";
import Navigation from "./components/layout/Navigation";
import HeroSection from "./components/hero/HeroSection";
import OverviewSection from "./components/sections/OverviewSection";
import EventStudySection from "./components/sections/EventStudySection";
import DIDSection from "./components/sections/DIDSection";
import SCMSection from "./components/sections/SCMSection";
import RDDSection from "./components/sections/RDDSection";
import MethodologySection from "./components/sections/MethodologySection";
import ComparisonSection from "./components/sections/ComparisonSection";
import Footer from "./components/layout/Footer";

export default function App() {
  return (
    <DrugProvider>
      <Navigation />
      <HeroSection />
      <OverviewSection />
      <EventStudySection />
      <DIDSection />
      <SCMSection />
      <RDDSection />
      <MethodologySection />
      <ComparisonSection />
      <Footer />
    </DrugProvider>
  );
}
