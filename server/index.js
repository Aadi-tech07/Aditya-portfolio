import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import sql from "./db.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "64kb" }));

const PORT = process.env.PORT || 5000;

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many messages sent. Please try again in 15 minutes." },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.get("/api/health", async (req, res) => {
  try {
    await sql`SELECT 1`;
    res.json({ status: "ok", database: "neon-postgres" });
  } catch (err) {
    res.status(500).json({ status: "error", error: err.message });
  }
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { name = "", email = "", subject = "", message = "", website = "" } = req.body || {};

    // Honeypot spam check: bots often fill hidden fields
    if (String(website).trim() !== "") {
      return res.status(201).json({ success: true });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim();
    const cleanSubject = String(subject).trim().slice(0, 160);
    const cleanMessage = String(message).trim();

    if (cleanName.length < 2 || cleanName.length > 100) {
      return res.status(400).json({ error: "Name must be between 2 and 100 characters." });
    }
    if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 160) {
      return res.status(400).json({ error: "Please provide a valid email address." });
    }
    if (cleanMessage.length < 10 || cleanMessage.length > 4000) {
      return res.status(400).json({ error: "Message must be between 10 and 4000 characters." });
    }

    const rows = await sql`
      INSERT INTO messages (name, email, subject, message)
      VALUES (${cleanName}, ${cleanEmail}, ${cleanSubject}, ${cleanMessage})
      RETURNING id
    `;

    res.status(201).json({ success: true, id: rows[0]?.id });
  } catch (err) {
    console.error("Error saving message:", err.message);
    res.status(500).json({ error: "Something went wrong saving your message." });
  }
});

app.get("/api/contact", async (req, res) => {
  try {
    const messages = await sql`
      SELECT id, name, email, subject, message, created_at AS "createdAt"
      FROM messages
      ORDER BY created_at DESC
    `;
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch messages." });
  }
});

app.get("/api/posts", async (req, res) => {
  try {
    const posts = await sql`
      SELECT
        slug,
        title,
        excerpt,
        content,
        tags,
        read_time AS "readTime",
        date,
        cover_gradient AS "coverGradient",
        created_at AS "createdAt"
      FROM posts
      ORDER BY created_at DESC
    `;
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch blog posts." });
  }
});

app.get("/api/posts/:slug", async (req, res) => {
  try {
    const rows = await sql`
      SELECT
        slug,
        title,
        excerpt,
        content,
        tags,
        read_time AS "readTime",
        date,
        cover_gradient AS "coverGradient",
        created_at AS "createdAt"
      FROM posts
      WHERE slug = ${req.params.slug}
      LIMIT 1
    `;
    if (rows.length === 0) {
      return res.status(404).json({ error: "Post not found." });
    }
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch blog post." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
