import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import sql from "./db.js";
import nodemailer from "nodemailer";
import helmet from "helmet";



const app = express();
const PORT = process.env.PORT || 5000;



app.use(helmet());

app.use(
  cors({
    origin: process.env.FRONTEND_URL
      ? process.env.FRONTEND_URL.split(",").map(url => url.trim())
      : true,
  })
);

app.use(express.json({ limit: "10kb" }));



const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const NOTIFICATION_EMAIL =
  process.env.NOTIFICATION_EMAIL || process.env.GMAIL_USER;



const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many messages sent. Please try again in 15 minutes.",
  },
});


const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}



app.get("/api/health", async (req, res) => {
  try {
    await sql`SELECT 1`;

    res.status(200).json({
      status: "ok",
      database: "neon-postgres",
    });
  } catch (err) {
    console.error("DATABASE HEALTH ERROR:", err);

    res.status(500).json({
      status: "error",
      error: "Database connection failed.",
    });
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

    res.status(200).json(posts);

  } catch (err) {
    console.error("GET /api/posts ERROR:", err);

    res.status(500).json({
      success: false,
      error: "Could not fetch blog posts.",
      details: err.message,
    });
  }
});


app.get("/api/posts/:slug", async (req, res) => {
  try {
    const { slug } = req.params;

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
      return res.status(404).json({
        error: "Post not found.",
      });
    }

    res.status(200).json(rows[0]);

  } catch (err) {
    console.error("GET /api/posts/:slug ERROR:", err);

    res.status(500).json({
      success: false,
      error: "Could not fetch blog post.",
      details: err.message,
    });
  }
});



app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const {
      name = "",
      email = "",
      subject = "",
      message = "",
      website = "",
    } = req.body || {};

    // Honeypot spam protection
    if (String(website).trim() !== "") {
      return res.status(201).json({ success: true });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim();

    const cleanSubject = String(subject)
      .trim()
      .replace(/[\r\n]/g, " ")
      .slice(0, 160);

    const cleanMessage = String(message).trim();

    // Validation
    if (cleanName.length < 2 || cleanName.length > 100) {
      return res.status(400).json({
        error: "Name must be between 2 and 100 characters.",
      });
    }

    if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 160) {
      return res.status(400).json({
        error: "Please provide a valid email address.",
      });
    }

    if (cleanMessage.length < 10 || cleanMessage.length > 4000) {
      return res.status(400).json({
        error: "Message must be between 10 and 4000 characters.",
      });
    }

    // Save message in Neon PostgreSQL
    const rows = await sql`
      INSERT INTO messages (name, email, subject, message)
      VALUES (
        ${cleanName},
        ${cleanEmail},
        ${cleanSubject},
        ${cleanMessage}
      )
      RETURNING id
    `;

    // Prepare safe HTML
    const safeName = escapeHtml(cleanName);
    const safeEmail = escapeHtml(cleanEmail);
    const safeSubject = escapeHtml(cleanSubject || "No subject");

    const safeMessage = escapeHtml(cleanMessage)
      .replace(/\n/g, "<br>");

    const mailFrom =
      `Portfolio Contact <${process.env.GMAIL_USER}>`;

    // Owner notification email
    const notificationEmail = transporter.sendMail({
      from: mailFrom,
      to: NOTIFICATION_EMAIL,
      replyTo: cleanEmail,
      subject: `New Portfolio Message: ${cleanSubject || "No Subject"}`,

      text: `
New message received through your portfolio.

Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject || "No subject"}

Message:
${cleanMessage}
      `,

      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr>
          <h3>Message</h3>
          <p>${safeMessage}</p>
        </div>
      `,
    });

    // Visitor confirmation email
    const confirmationEmail = transporter.sendMail({
      from: mailFrom,
      to: cleanEmail,
      subject: "Thank you for contacting me!",

      text: `
Hi ${cleanName},

Thank you for reaching out through my portfolio.

I have successfully received your message and will get back to you as soon as possible.

Best regards,
Aditya Raj
      `,

      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Thank You for Contacting Me!</h2>
          <p>Hi ${safeName},</p>
          <p>
            Thank you for reaching out through my portfolio.
            I have successfully received your message.
          </p>
          <p>
            I will review your message and get back to you
            as soon as possible.
          </p>
          <br>
          <p>Best regards,<br><strong>Aditya Raj</strong></p>
        </div>
      `,
    });

    // Wait for both email operations
    const emailResults = await Promise.allSettled([
      notificationEmail,
      confirmationEmail,
    ]);

    const notificationSent =
      emailResults[0].status === "fulfilled";

    const confirmationSent =
      emailResults[1].status === "fulfilled";

    console.log("EMAIL DELIVERY RESULTS:", {
      notificationSent,
      confirmationSent,
    });

    if (!notificationSent) {
      console.error(
        "OWNER EMAIL FAILED:",
        emailResults[0].reason
      );
    }

    if (!confirmationSent) {
      console.error(
        "VISITOR EMAIL FAILED:",
        emailResults[1].reason
      );
    }

    // Final response
    res.status(201).json({
      success: true,
      id: rows[0]?.id,
      backendVersion: "EMAIL-ENABLED-V1",
      emails: {
        notificationSent,
        confirmationSent,
      },
    });

  } catch (err) {
    console.error("POST /api/contact ERROR:", err);

    res.status(500).json({
      success: false,
      error: "Something went wrong saving your message.",
    });
  }
});


app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
