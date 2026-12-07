
import HeroBanner from "./components/HeroBanner";
import TreatmentsSection from "./components/TreatmentsSection";

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col">

      {/* Hero Banner */}
      <HeroBanner />

      {/* Second Section: Our Treatments */}
      <TreatmentsSection />
    </main>
  );
}
