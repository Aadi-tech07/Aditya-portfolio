import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import fallbackPosts from "../data/blogPosts.js";
import { RevealText } from "../components/RevealText.jsx";
import "./Blog.css";

const PREVIEW_COUNT = 3;
const API_URL = import.meta.env.VITE_API_URL || "";

export default function Blog() {
  const [activeTab, setActiveTab] = useState("blog");
  const [posts, setPosts] = useState(fallbackPosts);
  const [showAll, setShowAll] = useState(false);

  const [papersData, setPapersData] = useState({ currentlyReading: null, papers: [] });
  const [paperTag, setPaperTag] = useState("All");
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/api/posts`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setPosts(data);
        }
      })
      .catch(() => {
        // Fallback to local blogPosts.js when backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/data/papers.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data) setPapersData(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const visiblePosts = showAll ? posts : posts.slice(0, PREVIEW_COUNT);
  const hasMorePosts = posts.length > PREVIEW_COUNT;

  const paperTags = useMemo(() => {
    const unique = Array.from(new Set(papersData.papers.map((p) => p.tag)));
    return ["All", ...unique];
  }, [papersData.papers]);

  const filteredPapers = useMemo(() => {
    if (paperTag === "All") return papersData.papers;
    return papersData.papers.filter((p) => p.tag === paperTag);
  }, [papersData.papers, paperTag]);

  return (
    <section id="blog" className="section">
      <div className="wrap">
        <div className="blog-head">
          <div>
            <p className="eyebrow">Blog_&_Research</p>
            <RevealText>
              <h2 className="section-title" data-cursor="text">
                Thoughts, Build Notes &amp; Papers.
              </h2>
            </RevealText>
          </div>

          {activeTab === "blog" && hasMorePosts && (
            <button
              className="pill-btn pill-btn-solid"
              data-cursor="link"
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll ? "Show Less" : `Read All Posts (${posts.length}) ↗`}
            </button>
          )}
        </div>

        <div className="research-tabs" role="tablist" aria-label="Blog and research tabs">
          <button
            role="tab"
            aria-selected={activeTab === "blog"}
            className={`filter-pill ${activeTab === "blog" ? "is-active" : ""}`}
            data-cursor="link"
            onClick={() => setActiveTab("blog")}
          >
            Blog ({posts.length})
            {activeTab === "blog" && (
              <motion.span
                layoutId="blogTabIndicator"
                className="filter-pill-bg"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
              />
            )}
          </button>
          <button
            role="tab"
            aria-selected={activeTab === "papers"}
            className={`filter-pill ${activeTab === "papers" ? "is-active" : ""}`}
            data-cursor="link"
            onClick={() => setActiveTab("papers")}
          >
            Papers &amp; Reading ({papersData.papers.length})
            {activeTab === "papers" && (
              <motion.span
                layoutId="blogTabIndicator"
                className="filter-pill-bg"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
              />
            )}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "blog" ? (
            <motion.div
              key="tab-blog"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="blog-grid"
            >
              {visiblePosts.map((post) => (
                <Link
                  to={`/blog/${post.slug}`}
                  className="blog-card"
                  key={post.slug || post.title}
                  data-cursor="view"
                >
                  <div
                    className="blog-poster"
                    style={post.coverGradient ? { background: post.coverGradient } : undefined}
                  >
                    <span className="blog-poster-site">aditya.dev // article</span>
                    <h4>{post.title}</h4>
                    <div className="blog-poster-dots" aria-hidden="true">
                      <span /><span /><span /><span />
                      <span /><span /><span /><span />
                    </div>
                  </div>
                  <div className="blog-body">
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className="blog-tags">
                      {(post.tags || []).map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="blog-meta">
                      <span>⏱ {post.readTime}</span>
                      <span>{post.date} · Read →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="tab-papers"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              {papersData.currentlyReading && (
                <a
                  href={papersData.currentlyReading.link}
                  target="_blank"
                  rel="noreferrer"
                  className="currently-reading-strip"
                  data-cursor="link"
                >
                  <span className="status-dot" />
                  <span className="cr-label">Currently Reading:</span>
                  <strong className="cr-title">{papersData.currentlyReading.title}</strong>
                  <span className="cr-arrow">arXiv ↗</span>
                </a>
              )}

              <div className="paper-filters" role="group" aria-label="Filter papers by topic">
                {paperTags.map((tag) => (
                  <button
                    key={tag}
                    className={`paper-tag-btn ${paperTag === tag ? "is-active" : ""}`}
                    data-cursor="link"
                    onClick={() => setPaperTag(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <div className="papers-list">
                {filteredPapers.map((paper) => (
                  <article className="paper-card" key={paper.id}>
                    <div className="paper-card-top">
                      <div className="paper-badges">
                        <span className="tag">{paper.tag}</span>
                        <span className="tag">
                          {paper.venue} · {paper.year}
                        </span>
                        {paper.latest && (
                          <span className="paper-latest-badge">Latest</span>
                        )}
                      </div>
                      <a
                        href={paper.link}
                        target="_blank"
                        rel="noreferrer"
                        className="paper-link"
                        data-cursor="link"
                      >
                        Read Paper ↗
                      </a>
                    </div>
                    <h3 className="paper-title">{paper.title}</h3>
                    <div className="paper-authors">{paper.authors}</div>
                    <p className="paper-summary">{paper.summary}</p>
                  </article>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
