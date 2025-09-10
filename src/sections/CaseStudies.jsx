import SectionHeader from "../components/SectionHeader.jsx";
import CaseStudyCard from "../components/CaseStudyCard.jsx";
import Button from "../components/Button.jsx";

const CASES = [
  {
    logoText: "AM",
    company: "Astariqa • Fintech",
    title: "Nova Memorial",
    description:
      "Rebuilt an e‑commerce platform with a modular architecture, improving checkout speed and boosting CRO.",
    tags: ["UI/UX Design", "React", "Node", "SEO"],
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2100&auto=format&fit=crop",
    link: "#",
    metrics: { impact: "+38% conversions", time: "10 weeks" },
  },
  {
    logoText: "LT",
    company: "LogiTrack • Mobility",
    title: "Route Optimization Dashboard",
    description:
      "A high‑performance web app for fleet analytics and live route optimization with real‑time maps.",
    tags: ["Design System", "TypeScript", "Mapbox", "API"],
    image:
      "https://images.unsplash.com/photo-1551281044-8d8d0d8ff6d6?q=80&w=2100&auto=format&fit=crop",
    link: "#",
    metrics: { impact: "-27% delivery time", time: "12 weeks" },
    imageRight: true,
  },
  {
    logoText: "CR",
    company: "Craft Roasters • DTC",
    title: "Subscription Commerce Platform",
    description:
      "Migrated legacy stack to a headless storefront. Delivered blazing load times and flexible merchandising.",
    tags: ["Next.js", "Headless CMS", "A/B Testing"],
    image:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=2100&auto=format&fit=crop",
    link: "#",
    metrics: { impact: "TTFB < 100ms", time: "8 weeks" },
  },
  {
    logoText: "AL",
    company: "AltFit • Health",
    title: "Coaching Portal & Mobile Web",
    description:
      "Coach-to-client messaging, programs, and payments unified in one secure portal with PWA support.",
    tags: ["React", "PWA", "Stripe", "Auth"],
    image:
      "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2100&auto=format&fit=crop",
    link: "#",
    metrics: { impact: "+2.1x session time", time: "9 weeks" },
    imageRight: true,
  },
];

export default function CaseStudies() {
  return (
    <section className="section">
      <SectionHeader
        pretitle="Case studies"
        title="What we have delivered"
        subtitle="From new digital products to process optimization and support, we partner with businesses to deliver outcomes that matter."
      />

      <div className="container" style={{ marginTop: "28px" }}>
        {CASES.map((c) => (
          <CaseStudyCard key={c.title} {...c} />
        ))}

        <div className="center" style={{ marginTop: 32 }}>
          <Button href="#book">Book a call</Button>
          <span style={{ display: "inline-block", width: 12 }} />
          <Button variant="outline" href="#work">View our work</Button>
        </div>
      </div>
    </section>
  );
}