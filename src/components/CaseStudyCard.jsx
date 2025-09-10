import { FiArrowUpRight, FiTrendingUp, FiClock } from "react-icons/fi";

export default function CaseStudyCard({
  logoText = "AX",
  company = "Nova Memorial",
  title = "Nova Memorial",
  description = "From complex applications to bespoke platforms, we deliver high‑performance systems aligned with your goals and fuel business growth.",
  tags = ["UI/UX Design", "Web Development", "SEO"],
  image = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2100&auto=format&fit=crop",
  link = "#",
  metrics = { impact: "+38% conversions", time: "10 weeks" },
  imageRight = false,
}) {
  return (
    <article className={`case-card ${imageRight ? "image-right" : ""} reveal`}>
      <div className="case-content">
        <div className="case-meta">
          <div className="case-logo" aria-hidden>{logoText}</div>
          <div>
            <small style={{ color: "#7b8499", fontWeight: 700 }}>{company}</small>
          </div>
        </div>

        <div className="case-title">
          <h3>{title}</h3>
          <a className="view-link" href={link} aria-label={`View project: ${title}`}>
            View project <FiArrowUpRight />
          </a>
        </div>

        <p className="case-desc">{description}</p>

        <div className="case-tags">
          {tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>

        <div className="metrics">
          {metrics?.impact && (
            <span className="kpi"><FiTrendingUp /> {metrics.impact}</span>
          )}
          {metrics?.time && (
            <span className="kpi kpi--time"><FiClock /> {metrics.time}</span>
          )}
        </div>
      </div>

      <div className="case-media" role="img" aria-label={`${title} preview`}>
        <img src={image} alt="" />
      </div>
    </article>
  );
}