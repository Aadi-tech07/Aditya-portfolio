import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle.jsx";
import MagneticButton from "./MagneticButton.jsx";
import "./Navbar.css";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "blog", label: "Blog" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const pillRef = useRef(null);
  const linkRefs = useRef({});
  const indicatorRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!isHome) {
      if (location.pathname.startsWith("/blog")) setActive("blog");
      return;
    }

    let rafId = null;

    function detectActiveSection() {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      // If at the bottom of the page, highlight Contact
      if (docHeight > window.innerHeight && scrollBottom >= docHeight - 40) {
        setActive("contact");
        return;
      }

      const triggerY = 160;
      let current = links[0].id;

      for (const link of links) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = link.id;
        }
      }

      setActive(current);
    }

    function onScroll() {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        detectActiveSection();
        rafId = null;
      });
    }

    detectActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Re-evaluate once lazy-loaded sections mount into <main>
    const mainEl = document.getElementById("main-content");
    const observer = mainEl
      ? new MutationObserver(() => detectActiveSection())
      : null;
    if (observer && mainEl) {
      observer.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
    };
  }, [isHome, location.pathname]);

  useEffect(() => {
    function moveIndicator() {
      const el = linkRefs.current[active];
      const indicator = indicatorRef.current;
      if (!el || !indicator) return;
      indicator.style.width = `${el.offsetWidth}px`;
      indicator.style.transform = `translateX(${el.offsetLeft}px)`;
    }
    moveIndicator();
    document.fonts?.ready?.then(moveIndicator);
    window.addEventListener("resize", moveIndicator);
    return () => window.removeEventListener("resize", moveIndicator);
  }, [active, location.pathname]);

  function handleNavClick(e, id) {
    e.preventDefault();
    setMenuOpen(false);
    setActive(id);

    if (!isHome) {
      navigate(`/#${id}`);
      setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          if (window.__lenis) window.__lenis.scrollTo(target, { offset: -78 });
          else target.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      if (window.__lenis) window.__lenis.scrollTo(target, { offset: -78 });
      else target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a
          href="/#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="nav-brand"
          data-cursor="link"
        >
          [aditya.dev]
        </a>

        <nav className="nav-pill" ref={pillRef} aria-label="Primary navigation">
          {links.map((link) => (
            <a
              key={link.id}
              ref={(el) => (linkRefs.current[link.id] = el)}
              href={`/#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              data-cursor="link"
              className={active === link.id ? "active" : ""}
            >
              {link.label}
            </a>
          ))}
          <span className="nav-indicator" ref={indicatorRef} aria-hidden="true" />
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <MagneticButton className="nav-hire-wrap">
            <a
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="pill-btn pill-btn-solid nav-hire"
              data-cursor="link"
            >
              Hire Me ↗
            </a>
          </MagneticButton>
          <button
            className="nav-burger"
            data-cursor="link"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((link) => (
              <a
                key={link.id}
                href={`/#${link.id}`}
                data-cursor="link"
                className={active === link.id ? "active" : ""}
                onClick={(e) => handleNavClick(e, link.id)}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
