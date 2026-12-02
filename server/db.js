import "dotenv/config";
import { neon } from "@neondatabase/serverless";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error(
    "Missing DATABASE_URL. Copy server/.env.example to server/.env and paste your Neon Postgres connection string (?sslmode=require)."
  );
  process.exit(1);
}

// Neon HTTP SQL client (uses HTTPS / TLS over sslmode=require)
const sql = neon(DATABASE_URL);

export default sql;
