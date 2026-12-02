import { getSql } from "./_db.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  try {
    const sql = getSql();

    if (req.method === "POST") {
      const { name = "", email = "", subject = "", message = "", website = "" } = req.body || {};

      // Honeypot spam check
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
      return res.status(201).json({ success: true, id: rows[0]?.id });
    }

    if (req.method === "GET") {
      const messages = await sql`
        SELECT id, name, email, subject, message, created_at AS "createdAt"
        FROM messages
        ORDER BY created_at DESC
      `;
      return res.status(200).json(messages);
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("Contact API error:", err.message);
    return res.status(500).json({ error: "Server error processing request." });
  }
}
