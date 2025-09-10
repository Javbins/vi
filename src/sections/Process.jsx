// src/sections/Process.jsx
import SectionHeader from "../components/SectionHeader.jsx";
import { FiSearch, FiPenTool, FiCode, FiAirplay, FiTrendingUp } from "react-icons/fi";

function Step({ icon: Icon, title, desc, points, number }) {
  return (
    <article className="step-card reveal">
      <div className="step-number">{number}</div>
      <div className="step-icon">
        <Icon size={20} />
      </div>
      <h3 className="step-title">{title}</h3>
      <p className="step-desc">{desc}</p>
      <ul className="step-list">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </article>
  );
}

export default function Process() {
  return (
    <section className="section" id="process">
      <SectionHeader
        pretitle="How we work"
        title="A clear, no‑surprises process"
        subtitle="We keep the path from idea to launch simple, measurable, and collaborative."
      />

      <div className="container process-grid">
        <Step
          number="01"
          icon={FiSearch}
          title="Discover"
          desc="Understand goals, users, and constraints."
          points={["Stakeholder interviews", "Audit & research", "Success metrics"]}
        />
        <Step
          number="02"
          icon={FiPenTool}
          title="Design"
          desc="Prototype fast, validate faster."
          points={["User flows", "Hi‑fi prototypes", "Design system"]}
        />
        <Step
          number="03"
          icon={FiCode}
          title="Build"
          desc="Reliable, maintainable, and fast."
          points={["React/Next.js", "APIs & integrations", "QA & accessibility"]}
        />
        <Step
          number="04"
          icon={FiAirplay}
          title="Launch"
          desc="Ship with confidence."
          points={["Perf tuning", "Security checks", "Release plan"]}
        />
        <Step
          number="05"
          icon={FiTrendingUp}
          title="Optimize"
          desc="Improve what matters."
          points={["A/B tests", "CRO & SEO", "Roadmap updates"]}
        />
      </div>
    </section>
  );
}