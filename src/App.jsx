// src/App.jsx
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import CaseStudies from "./sections/CaseStudies.jsx";
import TestimonialCTA from "./sections/TestimonialCTA.jsx";
import Founders from "./sections/Founders.jsx";
import LogoWall from "./sections/LogoWall.jsx";
import Process from "./sections/Process.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <CaseStudies />
      <TestimonialCTA />
      <Founders />
      <LogoWall />
      <Process />

      <Footer />
    </main>
  );
}