import sql from "./db.js";

/**
 * Safe, idempotent database initialization script.
 * Creates the `messages` and `posts` tables in Neon Postgres if they do not exist.
 */
async function initDb() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS messages (
        id BIGSERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(160) NOT NULL,
        subject VARCHAR(160) NOT NULL DEFAULT '',
        message TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS posts (
        id BIGSERIAL PRIMARY KEY,
        slug VARCHAR(200) NOT NULL UNIQUE,
        title VARCHAR(240) NOT NULL,
        excerpt TEXT NOT NULL,
        content TEXT NOT NULL,
        tags TEXT[] NOT NULL DEFAULT '{}',
        read_time VARCHAR(40) NOT NULL DEFAULT '5 min',
        date VARCHAR(40) NOT NULL DEFAULT 'Nov 2026',
        cover_gradient TEXT NOT NULL DEFAULT '',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;

    console.log("Neon Postgres tables verified/created: messages, posts");
    process.exit(0);
  } catch (err) {
    console.error("Database initialization failed:", err.message);
    process.exit(1);
  }
}

initDb();
