import FaqSection from "@/_components/FaqSection";
import Features from "@/_components/Features";
import FooterReveal from "@/_components/Footer";
import Hero from "@/_components/Hero";
import HowItWorks from "@/_components/HowItWorks";
import Navbar from "@/_components/Navbar";
import TrackingScene from "@/_components/TrackingScene";

export default function page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        {/* <TrackingScene /> */}
        <Features />
        <HowItWorks />
        <FaqSection />
        <FooterReveal />
        <div />
      </main>
    </>
  );
}
