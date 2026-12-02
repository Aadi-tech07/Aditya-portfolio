import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import timeline from "../data/timeline.js";
import { RevealBlock, RevealText } from "../components/RevealText.jsx";
import "./Timeline.css";

export default function Timeline() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="timeline" className="section">
      <div className="wrap">
        <p className="eyebrow" style={{ justifyContent: "center" }}>
          Journey
        </p>
        <RevealText>
          <h2 className="section-title timeline-title" data-cursor="text">
            Experience &amp; Education
          </h2>
        </RevealText>

        <div className="timeline" ref={containerRef}>
          <div className="timeline-line" aria-hidden="true" />
          <motion.div
            className="timeline-progress"
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : scaleY,
              transformOrigin: "top center",
            }}
          />

          {timeline.map((item, i) => (
            <div
              className={`timeline-row ${i % 2 === 0 ? "left" : "right"}`}
              key={item.role}
            >
              <RevealBlock delay={i * 0.08} className="timeline-card-wrap">
                <div className="timeline-card">
                  <span className="tag timeline-date">{item.date}</span>
                  <h3>{item.role}</h3>
                  <div className="timeline-org">{item.org}</div>
                  <p>{item.description}</p>
                  <div className="project-tags">
                    {item.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealBlock>
              <div className="timeline-dot" />
              <div className="timeline-spacer" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
