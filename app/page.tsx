import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import FoodSection from "@/components/FoodSection";
import InfoStrip from "@/components/InfoStrip";
import Footer from "@/components/Footer";
import MobileOrderBar from "@/components/MobileOrderBar";

export default function Home() {
  return (
    <div
      style={{
        background: "var(--bone)",
        color: "var(--ink)",
        fontFamily: "var(--font-body)",
      }}
    >
      <Nav />
      <main>
        <Hero />
        <FoodSection />
        <InfoStrip />
      </main>
      <Footer />
      <MobileOrderBar />
    </div>
  );
}
