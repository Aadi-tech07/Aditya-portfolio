
import "dotenv/config";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

try {
  await transporter.verify();
  console.log("Gmail authentication successful!");

  const result = await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: process.env.NOTIFICATION_EMAIL,
    subject: "Portfolio Gmail Test",
    text: "Your portfolio Gmail notification system is working!",
  });

  console.log("Test email sent:", result.messageId);
} catch (error) {
  console.error("Gmail Error:", error.message);
}
