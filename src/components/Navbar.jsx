import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const [isShrunk, setIsShrunk] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY.current;

      if (currentScrollY <= 50) {
        setIsShrunk(false);
      } else if (diff > 8) {
        // Scrolling down
        setIsShrunk(true);
      } else if (diff < -8) {
        // Scrolling up
        setIsShrunk(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const mobile = window.matchMedia("(width < 768px)");
    const closeOnDesktop = (event) => {
      if (!event.matches) setIsMenuOpen(false);
    };
    const closeOnOutsidePress = (event) => {
      if (!navRef.current?.contains(event.target)) setIsMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    mobile.addEventListener("change", closeOnDesktop);
    document.addEventListener("pointerdown", closeOnOutsidePress);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      mobile.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  const closeAfterNavigation = () => {
    if (!isMenuOpen) return;

    setIsMenuOpen(false);
    toggleRef.current?.focus();
  };

  const positionHighlight = (event) => {
    if (event.pointerType === "touch") return;

    const link = event.target.closest(".nav-link");
    if (!link) return;

    // Layout offsets stay in the navbar's own coordinate space as it shrinks.
    const center = link.offsetLeft + link.offsetWidth / 2;
    event.currentTarget.style.setProperty("--nav-highlight-x", `${center}px`);
  };

  return (
    <nav
      className={`navbar ${isShrunk ? "shrink" : ""} ${isMenuOpen ? "menu-open" : ""}`}
      aria-label="Main navigation"
      ref={navRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsMenuOpen(false);
        }
      }}
    >
      <div className="nav-container" onPointerOver={positionHighlight}>
        <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
          KaiSheng
        </Link>
        <button
          type="button"
          className="nav-toggle pill-link icon-only"
          ref={toggleRef}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-nav-links"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <ul id="primary-nav-links" className="nav-menu">
          <li className="nav-item">
            <Link to="/#about" className="nav-link" aria-label="About" onClick={closeAfterNavigation}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="10" r="3" />
                <path d="M7 20c0-3.3 2.7-5 5-5s5 1.7 5 5" />
              </svg>
              <span className="nav-label">About</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/#work" className="nav-link" aria-label="Work" onClick={closeAfterNavigation}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="7" width="18" height="13" rx="4" />
                <path d="M8 7V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V7" />
                <path d="M8 11v4" />
                <path d="M16 11v4" />
                <rect x="11" y="11" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
              </svg>
              <span className="nav-label">Work</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/#projects" className="nav-link" aria-label="Projects" onClick={closeAfterNavigation}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" rx="4" />
                <path d="M7 9l3 3-3 3" />
                <path d="M12 15h5" />
              </svg>
              <span className="nav-label">Projects</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/photography" className="nav-link" aria-label="Photos" onClick={closeAfterNavigation}>
              <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="7" width="18" height="13" rx="4" />
                <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3a1.5 1.5 0 0 1 1.5 1.5V7" />
                <circle cx="12" cy="13.5" r="3.5" />
                <circle cx="18" cy="10" r="1.2" fill="currentColor" stroke="none" />
              </svg>
              <span className="nav-label">Photos</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

