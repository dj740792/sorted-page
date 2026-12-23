import Features from "@/_components/Features";
import Hero from "@/_components/Hero";
import Navbar from "@/_components/Navbar";
import TrackingScene from "@/_components/TrackingScene";

export default function page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrackingScene />
        <Features />
        <div />
      </main>
    </>
  );
}
