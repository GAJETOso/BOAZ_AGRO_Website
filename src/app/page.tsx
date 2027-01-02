import { preload } from "react-dom";
import Navbar from "../components/Navbar";
import ScrollProgress from "../components/ScrollProgress";
import Hero from "../components/Hero";
import Ticker from "../components/Ticker";
import About from "../components/About";
import Divisions from "../components/Divisions";
import Agritech from "../components/Agritech";
import Exports from "../components/Exports";
import Produce from "../components/Produce";
import Logistics from "../components/Logistics";
import Circularity from "../components/Circularity";
import Why from "../components/Why";
import Faq from "../components/Faq";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { photos } from "../data/images";

export default function Home() {
  // The hero photo is the largest thing on the first screen: start it early.
  // Browsers without AVIF ignore this hint and use the CSS fallback.
  preload(photos.hero.avif, { as: "image", type: "image/avif", fetchPriority: "high" });
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Ticker />
      <About />
      <Divisions />
      <Agritech />
      <Exports />
      <Produce />
      <Logistics />
      <Circularity />
      <Why />
      <Faq />
      <Contact />
      <Footer />
    </>
  );
}
