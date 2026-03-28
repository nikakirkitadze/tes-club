import CursorGlow from "@/components/CursorGlow";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Events from "@/components/Events";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Instagram from "@/components/Instagram";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <Events />
        <About />
        <Gallery />
        <Instagram />
        <Location />
      </main>
      <Footer />
    </>
  );
}
