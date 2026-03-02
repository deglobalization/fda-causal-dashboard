import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { id: "overview", label: "OVERVIEW" },
  { id: "event-study", label: "EVENT STUDY" },
  { id: "did", label: "DID" },
  { id: "scm", label: "SCM" },
  { id: "rdd", label: "RDD" },
  { id: "methodology", label: "METHODOLOGY" },
  { id: "comparison", label: "COMPARISON" },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav className="nav">
        <div className="nav__inner">
          <a
            className="nav__logo"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            FDA Causal Inference
          </a>

          <ul className="nav__links">
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <a
                  className={`nav__link${activeSection === id ? " nav__link--active" : ""}`}
                  href={`#${id}`}
                  onClick={(e) => { e.preventDefault(); handleClick(id); }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className={`nav__hamburger${menuOpen ? " nav__hamburger--open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="메뉴"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`nav__overlay${menuOpen ? " nav__overlay--open" : ""}`}>
        {NAV_ITEMS.map(({ id, label }) => (
          <a
            key={id}
            className="nav__overlay-link"
            href={`#${id}`}
            onClick={(e) => { e.preventDefault(); handleClick(id); }}
          >
            {label}
          </a>
        ))}
      </div>
    </>
  );
}
