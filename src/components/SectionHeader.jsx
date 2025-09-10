export default function SectionHeader({ pretitle, title, subtitle, center = true }) {
  return (
    <header className={`container ${center ? "center" : ""} reveal`}>
      {pretitle && <span className="pretitle">{pretitle}</span>}
      {title && <h2 className="h1">{title}</h2>}
      {subtitle && <p className="subtle" style={{ maxWidth: 680, margin: center ? "0 auto" : "0" }}>{subtitle}</p>}
    </header>
  );
}