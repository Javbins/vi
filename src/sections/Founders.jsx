// src/sections/Founders.jsx
import SectionHeader from "../components/SectionHeader.jsx";
import { FiLinkedin } from "react-icons/fi";

function FounderCard({ name, title, bio, avatar, linkedin }) {
  return (
    <article className="founder-card reveal">
      <div className="founder-top">
        <img className="founder-avatar" src={avatar} alt={`${name} headshot`} />
        <div>
          <h3 className="founder-name">{name}</h3>
          <div className="founder-title">{title}</div>
        </div>
      </div>

      <p className="founder-bio">{bio}</p>

      <div className="founder-links">
        <a
          className="social-link"
          href={linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label={`${name} on LinkedIn`}
          title="LinkedIn"
        >
          <FiLinkedin size={18} />
          LinkedIn
        </a>
      </div>
    </article>
  );
}

export default function Founders() {
  return (
    <section className="section">
      <div className="container">
        <div className="about-card">
          <SectionHeader
            pretitle="About us"
            title="Who's behind Astariqa"
            subtitle="A team of experienced professionals dedicated to building smart, flexible, and reliable software solutions—tailored to your business needs."
            center
          />

          <div className="founders-grid">
            <FounderCard
              name="Aleksa Tachev"
              title="Co‑Founder & CEO"
              avatar="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=800&auto=format&fit=crop"
              linkedin="#"
              bio="Front‑end and product leader with a track record across e‑commerce and energy. Obsessed with usability, data‑informed decisions, and shipping fast without breaking quality."
            />

            <FounderCard
              name="Kristiyan Valchev"
              title="Co‑Founder & CTO"
              avatar="https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop"
              linkedin="#"
              bio="Systems thinker and platform engineer. Scales teams and systems, builds pragmatic design systems, and keeps performance/observability first."
            />
          </div>
        </div>
      </div>
    </section>
  );
}