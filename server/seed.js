import sql from "./db.js";
import posts from "../src/data/blogPosts.js";

/**
 * Seeds starter blog posts into Neon Postgres (idempotent upsert by slug).
 */
async function seed() {
  try {
    console.log("Seeding blog posts into Neon Postgres...");

    for (const post of posts) {
      await sql`
        INSERT INTO posts (slug, title, excerpt, content, tags, read_time, date, cover_gradient)
        VALUES (
          ${post.slug},
          ${post.title},
          ${post.excerpt},
          ${post.content},
          ${post.tags || []},
          ${post.readTime || "5 min"},
          ${post.date || "Nov 2026"},
          ${post.coverGradient || ""}
        )
        ON CONFLICT (slug) DO UPDATE SET
          title = EXCLUDED.title,
          excerpt = EXCLUDED.excerpt,
          content = EXCLUDED.content,
          tags = EXCLUDED.tags,
          read_time = EXCLUDED.read_time,
          date = EXCLUDED.date,
          cover_gradient = EXCLUDED.cover_gradient
      `;
      console.log(`  Upserted: ${post.slug}`);
    }

    console.log("Seed complete.");
    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exit(1);
  }
}

seed();
