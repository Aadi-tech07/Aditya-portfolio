import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import fallbackPosts from "../data/blogPosts.js";
import "./BlogPost.css";

const API_URL = import.meta.env.VITE_API_URL || "";

function slugifyHeading(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export default function BlogPost() {
  const { slug } = useParams();
  const prefersReduced = useReducedMotion();
  const [post, setPost] = useState(() =>
    fallbackPosts.find((p) => p.slug === slug) || null
  );
  const [loading, setLoading] = useState(!post);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    window.scrollTo(0, 0);
    let active = true;
    fetch(`${API_URL}/api/posts/${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && data.slug) {
          setPost(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const headings = useMemo(() => {
    if (!post?.content) return [];
    const lines = post.content.split("\n");
    return lines
      .filter((line) => /^##\s+/.test(line))
      .map((line) => {
        const text = line.replace(/^##\s+/, "").trim();
        return { text, id: slugifyHeading(text) };
      });
  }, [post]);

  if (loading && !post) {
    return (
      <main className="blog-post-page">
        <div className="wrap">
          <p className="eyebrow">Loading_Article</p>
        </div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="blog-post-page">
        <div className="wrap">
          <p className="eyebrow">404</p>
          <h1 className="section-title">Article not found.</h1>
          <Link to="/" className="pill-btn pill-btn-solid" style={{ marginTop: 24 }} data-cursor="link">
            ← Back to Portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <motion.main
      className="blog-post-page"
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {!prefersReduced && (
        <motion.div
          className="reading-progress"
          aria-hidden="true"
          style={{ scaleX }}
        />
      )}

      <div className="wrap blog-post-wrap">
        <Link to="/#blog" className="blog-back-link" data-cursor="link">
          ← Back to Blog &amp; Research
        </Link>

        <header className="blog-post-header">
          <div className="blog-post-meta-row">
            <span>{post.date}</span>
            <span>·</span>
            <span>⏱ {post.readTime} read</span>
          </div>
          <h1 className="blog-post-title" data-cursor="text">
            {post.title}
          </h1>
          <p className="blog-post-excerpt">{post.excerpt}</p>
          <div className="blog-tags">
            {(post.tags || []).map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="blog-post-layout">
          {headings.length > 0 && (
            <aside className="blog-toc" aria-label="Table of contents">
              <div className="blog-toc-title">On This Page</div>
              <ul>
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} data-cursor="link">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <article className="blog-markdown">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight]}
              components={{
                h2: ({ children }) => {
                  const id = slugifyHeading(
                    Array.isArray(children) ? children.join("") : children
                  );
                  return <h2 id={id}>{children}</h2>;
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </article>
        </div>
      </div>
    </motion.main>
  );
}
