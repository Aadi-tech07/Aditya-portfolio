import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import certificates from "../data/certificates.js";
import AnimatedCounter from "../components/AnimatedCounter.jsx";
import { RevealText } from "../components/RevealText.jsx";
import "./Certificates.css";

const PREVIEW_COUNT = 3;

function CertCard({ cert, idx }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  function handleMove(e) {
    if (prefersReduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
  }

  function handleLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <motion.div
      layout
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: idx * 0.04 }}
      className="cert-card"
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="cert-icon">{cert.icon}</div>
      <div className="cert-title">{cert.title}</div>
      <div className="cert-org">{cert.org}</div>
      {cert.detail && <p className="cert-detail">{cert.detail}</p>}
    </motion.div>
  );
}

export default function Certificates() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? certificates : certificates.slice(0, PREVIEW_COUNT);
  const hasMore = certificates.length > PREVIEW_COUNT;

  return (
    <section id="certificates" className="section">
      <div className="wrap">
        <div className="certs-head">
          <div>
            <p className="eyebrow">Credentials</p>
            <RevealText>
              <h2 className="section-title" data-cursor="text">
                Certifications.
              </h2>
            </RevealText>
            <div className="certs-count-pill">
              <span className="status-dot" />
              <span>
                <strong>
                  <AnimatedCounter value={certificates.length} />
                </strong>{" "}
                Verified Credentials
              </span>
            </div>
          </div>

          {hasMore && (
            <button
              className="pill-btn pill-btn-solid"
              data-cursor="link"
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll ? "Show Less" : `View All (${certificates.length}) ↗`}
            </button>
          )}
        </div>

        <motion.div layout className="certs-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((cert, idx) => (
              <CertCard cert={cert} idx={idx} key={cert.title} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
