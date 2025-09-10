// src/sections/LogoWall.jsx
import SectionHeader from "../components/SectionHeader.jsx";

const logos = [
  { alt: "Nova", src: "https://dummyimage.com/144x44/e9eef7/8a94a6&text=Nova" },
  { alt: "LogiTrack", src: "https://dummyimage.com/144x44/e9eef7/8a94a6&text=LogiTrack" },
  { alt: "Craft Roasters", src: "https://dummyimage.com/144x44/e9eef7/8a94a6&text=Craft" },
  { alt: "AltFit", src: "https://dummyimage.com/144x44/e9eef7/8a94a6&text=AltFit" },
  { alt: "BluePeak", src: "https://dummyimage.com/144x44/e9eef7/8a94a6&text=BluePeak" },
  { alt: "Uplink", src: "https://dummyimage.com/144x44/e9eef7/8a94a6&text=Uplink" },
  { alt: "North", src: "https://dummyimage.com/144x44/e9eef7/8a94a6&text=North" },
  { alt: "Stride", src: "https://dummyimage.com/144x44/e9eef7/8a94a6&text=Stride" },
];

export default function LogoWall() {
  return (
    <section className="section" id="clients">
      <SectionHeader
        pretitle="Trusted by"
        title="Teams that chose Astariqa"
        subtitle="Startups and scale‑ups across fintech, mobility, DTC, and health."
      />
      <div className="container logo-wall reveal">
        <div className="logo-grid">
          {logos.map((l) => (
            <img key={l.alt} src={l.src} alt={l.alt} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
}