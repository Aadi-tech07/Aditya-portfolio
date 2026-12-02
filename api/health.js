import { getSql } from "./_db.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const sql = getSql();
    await sql`SELECT 1`;
    return res.status(200).json({ status: "ok", database: "neon-postgres" });
  } catch (err) {
    return res.status(500).json({ status: "error", error: err.message });
  }
}
