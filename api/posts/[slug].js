import { getSql } from "../_db.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { slug } = req.query;
    const sql = getSql();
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
      WHERE slug = ${slug}
      LIMIT 1
    `;
    if (rows.length === 0) {
      return res.status(404).json({ error: "Post not found." });
    }
    return res.status(200).json(rows[0]);
  } catch (err) {
    return res.status(500).json({ error: "Could not fetch blog post." });
  }
}
