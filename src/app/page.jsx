import Hero from "@/_components/Hero";

import Navbar from "@/_components/Navbar";

export default function page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <div className="h-screen"></div>
        <div/>
        
      </main>
    </>
  );
}
