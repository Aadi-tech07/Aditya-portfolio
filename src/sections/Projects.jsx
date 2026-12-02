import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import projects from "../data/projects.js";
import { RevealText } from "../components/RevealText.jsx";
import "./Projects.css";

const PREVIEW_COUNT = 3;
const CATEGORIES = ["All", "Full Stack", "AI", "Frontend", "Backend"];

function ProjectCard({ project }) {
  const [revealed, setRevealed] = useState(false);
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();

  function handleMouseMove(e) {
    if (prefersReduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
  }

  function handleMouseLeave() {
    if (cardRef.current) {
      cardRef.current.style.transform = "";
    }
  }

  return (
    <motion.article
      layout
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="project-card"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`project-preview ${revealed ? "is-revealed" : ""}`}
        data-cursor="view"
        onClick={() => setRevealed((v) => !v)}
      >
        <img src={project.image} alt={project.title} loading="lazy" />
        {project.status === "In Progress" && (
          <div className="project-status-badge" aria-label="Project status: In Progress">
            <span className="status-dot status-dot-amber" />
            <span>{project.statusLabel || "Building"}</span>
          </div>
        )}
        <div className="project-overlay">
          <div className="project-overlay-actions">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                className="pill-btn pill-btn-solid"
                data-cursor="link"
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                View Live ↗
              </a>
            ) : (
              <span className="pill-btn pill-btn-ghost is-disabled">Live Soon</span>
            )}

            {project.codeUrl ? (
              <a
                href={project.codeUrl}
                className="pill-btn pill-btn-ghost"
                data-cursor="link"
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                GitHub ↗
              </a>
            ) : (
              <span className="pill-btn pill-btn-ghost is-disabled">Repo Soon</span>
            )}
          </div>
        </div>
      </div>

      <div className="project-body">
        <div className="project-title-row">
          <h3 data-cursor="text">{project.title}</h3>
          <div className="project-links">
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub repository`}
                data-cursor="link"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
                </svg>
              </a>
            )}
          </div>
        </div>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.categories?.includes(activeCategory));

  const visible = showAll ? filtered : filtered.slice(0, PREVIEW_COUNT);
  const hasMore = filtered.length > PREVIEW_COUNT;

  function handleCategoryChange(cat) {
    setActiveCategory(cat);
    setShowAll(false);
  }

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="projects-head">
          <div>
            <p className="eyebrow">Selected_Work</p>
            <RevealText>
              <h2 className="section-title" data-cursor="text">
                Projects Built To Ship.
              </h2>
            </RevealText>
          </div>
          {hasMore && (
            <button
              className="pill-btn pill-btn-solid"
              data-cursor="link"
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll ? "Show Less" : `View All Projects (${filtered.length}) ↗`}
            </button>
          )}
        </div>

        <div className="project-filters" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              data-cursor="link"
              className={`filter-pill ${activeCategory === cat ? "is-active" : ""}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
              {activeCategory === cat && (
                <motion.span
                  layoutId="projectFilterIndicator"
                  className="filter-pill-bg"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                />
              )}
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard project={project} key={project.title} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
