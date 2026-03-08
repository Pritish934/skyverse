import Navbar from "/components/Navbar";
import Ticker from "/components/Ticker";
import Hero from "/components/Hero";
import Experience from "/components/Experience";
import Games from "/components/Games";
import Pricing from "/components/Pricing";
import Reviews from "/components/Reviews";
import Visit from "/components/Visit";
import Footer from "/components/Footer";
import GridBackground from "/components/GridBackground";
import CursorEffect from "/components/CursorEffect";
import ScrollReveal from "/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <GridBackground />
      <CursorEffect />
      <ScrollReveal />
      <Navbar />
      <Ticker />
      <main>
        <Hero />
        <Experience />
        <Games />
        <Pricing />
        <Reviews />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
