import { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const footerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  function handleMouseMove(e) {
    const el = footerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--fx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--fy", `${e.clientY - rect.top}px`);
  }

  function scrollToId(e, id) {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      if (window.__lenis) window.__lenis.scrollTo(target, { offset: -78 });
      else target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <footer className="footer" ref={footerRef} onMouseMove={handleMouseMove}>
      <div className="footer-bg" aria-hidden="true">OPEN TO WORK</div>
      <div className="footer-bg footer-bg-spotlight" aria-hidden="true">OPEN TO WORK</div>

      <div className="wrap footer-inner">
        <div className="footer-top">
          <a href="/#home" onClick={(e) => scrollToId(e, "home")} className="nav-brand" data-cursor="link">
            [aditya.dev]
          </a>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="/#about" onClick={(e) => scrollToId(e, "about")} data-cursor="link">About</a>
            <a href="/#projects" onClick={(e) => scrollToId(e, "projects")} data-cursor="link">Projects</a>
            <a href="/#blog" onClick={(e) => scrollToId(e, "blog")} data-cursor="link">Blog</a>
            <a href="/#certificates" onClick={(e) => scrollToId(e, "certificates")} data-cursor="link">Certificates</a>
            <a href="/#contact" onClick={(e) => scrollToId(e, "contact")} data-cursor="link">Contact</a>
          </nav>

          <div className="footer-socials">
            <a
              href="https://github.com/Aadi-tech07"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              data-cursor="link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.94.57.1.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 015.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.7.41.36.78 1.06.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .3.21.66.79.55A11.5 11.5 0 0023.5 12C23.5 5.73 18.27.5 12 .5z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/aditya-raj1904"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              data-cursor="link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.44-2.14 2.94v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
            </a>
            <a
              href="mailto:adityaraj19004@gmail.com"
              aria-label="Email"
              data-cursor="link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Designed &amp; Built by <strong>Aditya Raj</strong> · Patna, Bihar
          </p>
          <div className="footer-bottom-right">
            <span>© {new Date().getFullYear()}</span>
            <a
              href="/#home"
              onClick={(e) => scrollToId(e, "home")}
              className="pill-btn pill-btn-ghost"
              data-cursor="link"
            >
              Back to Start ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
