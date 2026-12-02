import { useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "../components/MagneticButton.jsx";
import { RevealBlock, RevealText } from "../components/RevealText.jsx";
import "./Contact.css";

const contactRows = [
  { label: "adityaraj19004@gmail.com", href: "mailto:adityaraj19004@gmail.com", icon: "mail" },
  { label: "+91-7260854241", href: "tel:+917260854241", icon: "phone" },
  { label: "github.com/Aadi-tech07", href: "https://github.com/Aadi-tech07", icon: "github" },
  { label: "linkedin.com/in/aditya-raj1904", href: "https://www.linkedin.com/in/aditya-raj1904", icon: "linkedin" },
];

const API_URL = import.meta.env.VITE_API_URL || "";

const STATUS = {
  IDLE: "idle",
  SENDING: "sending",
  SENT: "sent",
  ERROR: "error",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // honeypot field
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState(STATUS.IDLE);
  const [errorDetail, setErrorDetail] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validate() {
    const errs = {};
    if (form.name.trim().length < 2) {
      errs.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters.";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    // Honeypot triggered silently
    if (form.website.trim() !== "") {
      setStatus(STATUS.SENT);
      return;
    }

    setStatus(STATUS.SENDING);
    setErrorDetail("");
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `Server responded with ${res.status}`);
      }
      setStatus(STATUS.SENT);
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (err) {
      const reason =
        err instanceof TypeError
          ? `Can't reach ${API_URL} — is the backend running?`
          : err.message;
      setErrorDetail(reason);
      setStatus(STATUS.ERROR);
    }
  }

  if (status === STATUS.SENT) {
    return (
      <section id="contact" className="section" style={{ borderBottom: "none", paddingBottom: 55 }}>
        <div className="wrap">
          <motion.div
            className="thank-you"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <motion.div
              className="thank-you-icon"
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.1 }}
            >
              ✓
            </motion.div>
            <h2 className="section-title">Thank you!</h2>
            <p className="contact-p">
              Your message has been sent. I&apos;ll get back to you as soon as I can.
            </p>
            <button
              className="pill-btn pill-btn-ghost"
              data-cursor="link"
              onClick={() => setStatus(STATUS.IDLE)}
            >
              Send another message
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="section" style={{ borderBottom: "none", paddingBottom: 55 }}>
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <RevealText>
            <h2 className="section-title" data-cursor="text">
              Let&apos;s Build Something.
            </h2>
          </RevealText>
          <RevealBlock delay={0.08}>
            <p className="contact-p">
              Based in Patna, Bihar · Open to Full Stack / MERN Stack roles,
              internships, and collaborations. The fastest way to reach me is
              email.
            </p>
          </RevealBlock>

          <div className="contact-actions-row">
            <div className="availability-pill" style={{ marginBottom: 0 }}>
              <span className="status-dot" />
              Available for work
            </div>
            <MagneticButton>
              <a
                href="/Aadi_Resume_01.pdf"
                download="Aadi_Resume_01.pdf"
                className="pill-btn pill-btn-solid contact-resume-btn"
                data-cursor="link"
              >
                Download Resume ⬇
              </a>
            </MagneticButton>
          </div>

          <div className="contact-rows">
            {contactRows.map((row) => (
              <a
                href={row.href}
                key={row.label}
                className="contact-row"
                data-cursor="link"
                target={row.href.startsWith("http") ? "_blank" : undefined}
                rel={row.href.startsWith("http") ? "noreferrer" : undefined}
              >
                <span className="contact-icon">
                  {row.icon === "mail" && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M22 6l-10 7L2 6" />
                    </svg>
                  )}
                  {row.icon === "phone" && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  )}
                  {row.icon === "github" && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.94.57.1.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 015.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.7.41.36.78 1.06.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .3.21.66.79.55A11.5 11.5 0 0023.5 12C23.5 5.73 18.27.5 12 .5z" />
                    </svg>
                  )}
                  {row.icon === "linkedin" && (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.44-2.14 2.94v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
                    </svg>
                  )}
                </span>
                {row.label}
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {/* Honeypot field hidden from real users */}
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={handleChange}
            />
          </div>

          <div>
            <input
              name="name"
              placeholder="Your Name"
              aria-label="Your Name"
              aria-invalid={Boolean(fieldErrors.name)}
              required
              value={form.name}
              onChange={handleChange}
            />
            {fieldErrors.name && <p className="field-error">{fieldErrors.name}</p>}
          </div>

          <div>
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              aria-label="Email Address"
              aria-invalid={Boolean(fieldErrors.email)}
              required
              value={form.email}
              onChange={handleChange}
            />
            {fieldErrors.email && <p className="field-error">{fieldErrors.email}</p>}
          </div>

          <input
            name="subject"
            placeholder="Subject — Internship, Full-Stack Role, Project, Other"
            aria-label="Subject"
            value={form.subject}
            onChange={handleChange}
          />

          <div>
            <textarea
              name="message"
              placeholder="Your Message"
              aria-label="Your Message"
              aria-invalid={Boolean(fieldErrors.message)}
              rows={6}
              required
              value={form.message}
              onChange={handleChange}
            />
            {fieldErrors.message && <p className="field-error">{fieldErrors.message}</p>}
          </div>

          <button
            type="submit"
            className="pill-btn pill-btn-solid"
            data-cursor="link"
            disabled={status === STATUS.SENDING}
            style={{ width: "100%", justifyContent: "center" }}
          >
            {status === STATUS.SENDING ? "Sending…" : "Send Message ➤"}
          </button>

          {status === STATUS.ERROR && (
            <p className="contact-note contact-note-error">
              {errorDetail} — see <code>server/SETUP.md</code> for backend setup.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
