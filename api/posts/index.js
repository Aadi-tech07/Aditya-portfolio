import { getSql } from "../_db.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const sql = getSql();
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
    return res.status(200).json(posts);
  } catch (err) {
    return res.status(500).json({ error: "Could not fetch blog posts." });
  }
}
