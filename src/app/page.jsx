import FaqSection from "@/_components/FaqSection";
import Features from "@/_components/Features";
import FooterReveal from "@/_components/Footer";
import Hero from "@/_components/Hero";
import HowItWorks from "@/_components/HowItWorks";
import Navbar from "@/_components/Navbar";
import About from "@/_components/About";
import PricingCard from "@/_components/Pricing";

export default function page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <PricingCard />
        <FaqSection />
        <FooterReveal />
        <div />
      </main>
    </>
  );
}
