import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "../components/MagneticButton.jsx";
import "./Hero.css";

const HeroCanvas = lazy(() => import("../components/HeroCanvas.jsx"));

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "AI Enthusiast",
];

function useRoleTypewriter(roles) {
  const prefersReduced = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setText(roles.join(" · "));
      return;
    }

    const current = roles[roleIdx];
    const speed = deleting ? 40 : 72;

    const timer = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), 1500);
        }
      } else {
        const next = current.slice(0, Math.max(0, text.length - 1));
        setText(next);
        if (next === "") {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIdx, roles, prefersReduced]);

  return text;
}

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const roleText = useRoleTypewriter(ROLES);
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 600], [0, prefersReduced ? 0 : 48]);

  return (
    <section id="home" className="hero">
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <motion.div
            className="availability-pill"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="status-dot" />
             Available for Full-Stack / MERN roles
          </motion.div>

          <h1 className="hero-name" data-cursor="text">
            <span className="hero-line-mask">
              <motion.span
                className="hero-line-inner"
                initial={prefersReduced ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                HEY, I&apos;M
              </motion.span>
            </span>
            <span className="hero-line-mask">
              <motion.span
                className="hero-line-inner hero-name-accent"
                initial={prefersReduced ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                ADITYA RAJ
              </motion.span>
            </span>
          </h1>

          <motion.div
            className="hero-role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <span className="hero-role-prefix">&gt;_</span>
            <span>{roleText}</span>
            {!prefersReduced && <span className="hero-caret" aria-hidden="true" />}
          </motion.div>

          <motion.p
            className="hero-tagline"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Full Stack / MERN Stack Developer building responsive web applications,
            RESTful APIs, and database-driven systems with a strong foundation in
            Data Structures &amp; Algorithms.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <MagneticButton>
              <a href="#projects" className="pill-btn pill-btn-solid" data-cursor="link">
                View Projects ↗
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="/Aadi_Resume_01.pdf"
                download="Aadi_Resume_01.pdf"
                className="pill-btn pill-btn-ghost"
                data-cursor="link"
              >
                Download Resume ⬇
              </a>
            </MagneticButton>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <a
              href="https://github.com/Aadi-tech07"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              data-cursor="link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.44-2.14 2.94v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
            </a>
            <a
              href="mailto:adityaraj19004@gmail.com"
              aria-label="Email Aditya Raj"
              data-cursor="link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
            </a>
          </motion.div>
        </div>

        <motion.div className="hero-photo" style={{ y: photoY }}>
          <img src="/images/Hero-Photo.png" alt="Aditya Raj — Full Stack Developer" />
        </motion.div>
      </div>

      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-track">
          <span>
            {" "}
            FULL STACK DEVELOPER * MERN STACK * JAVA &amp; SPRING BOOT * THREE.JS * RESTFUL APIS * AI ENTHUSIAST *{" "}
          </span>
          <span>
            {" "}
            FULL STACK DEVELOPER * MERN STACK * JAVA &amp; SPRING BOOT * THREE.JS * RESTFUL APIS * AI ENTHUSIAST *{" "}
          </span>
        </div>
      </div>
    </section>
  );
}
