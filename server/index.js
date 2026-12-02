import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import sql from "./db.js";
import nodemailer from "nodemailer";
import helmet from "helmet";


app.use(helmet());


const app = express();
app.use(cors());
app.use(express.json({ limit: "64kb" }));

app.use(helmet());
app.use(express.json({ limit: "10kb" }));

const PORT = process.env.PORT || 5000;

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
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,                   // Maximum 5 requests per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many messages sent. Please try again in 15 minutes.",
  },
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



app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const {
      name = "",
      email = "",
      subject = "",
      message = "",
      website = "",
    } = req.body || {};

    // Honeypot spam check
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

    // 1. Save message in Neon PostgreSQL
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

    // Escape visitor-provided content before inserting into HTML
    const safeName = escapeHtml(cleanName);
    const safeEmail = escapeHtml(cleanEmail);
    const safeSubject = escapeHtml(cleanSubject || "No subject");
    const safeMessage = escapeHtml(cleanMessage).replace(/\n/g, "<br>");

    const mailFrom = `Portfolio Contact <${process.env.GMAIL_USER}>`;

    // 2. Email notification to you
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

    // 3. Automatic confirmation email to visitor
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

    

// 4. Wait for both emails
const emailResults = await Promise.allSettled([
  notificationEmail,
  confirmationEmail,
]);

// Check email results
const notificationSent =
  emailResults[0].status === "fulfilled";

const confirmationSent =
  emailResults[1].status === "fulfilled";

// Log results
console.log("EMAIL DELIVERY RESULTS:", {
  notificationSent,
  confirmationSent,
});

// Owner notification error
if (!notificationSent) {
  console.error("OWNER EMAIL FAILED:", {
    error: emailResults[0].reason?.message,
    code: emailResults[0].reason?.code,
    response: emailResults[0].reason?.response,
  });
}

// Visitor confirmation error
if (!confirmationSent) {
  console.error("VISITOR EMAIL FAILED:", {
    recipient: cleanEmail,
    error: emailResults[1].reason?.message,
    code: emailResults[1].reason?.code,
    response: emailResults[1].reason?.response,
  });
} else {
  console.log("CONFIRMATION EMAIL ACCEPTED FOR:", cleanEmail);
}

// 5. Respond to frontend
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
    console.error("Error saving contact message:", err.message);

    res.status(500).json({
      error: "Something went wrong saving your message.",
    });
  }
});


// api contact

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
