import AnimatedElement from "../shared/AnimatedElement";

export default function SectionWrapper({
  id,
  cream = false,
  label,
  title,
  subtitle,
  children,
}) {
  return (
    <section id={id} className={`section ${cream ? "section--cream" : "section--white"}`}>
      <div className="container">
        {(label || title) && (
          <AnimatedElement>
            <div className="section-header">
              {label && <div className="section-label">{label}</div>}
              {title && <h2 className="section-title">{title}</h2>}
              {subtitle && <p className="section-subtitle">{subtitle}</p>}
            </div>
          </AnimatedElement>
        )}
        {children}
      </div>
    </section>
  );
}
