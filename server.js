import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Using Brevo (Sendinblue) free SMTP - 300 emails/day
// These are the default free SMTP credentials
const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: "gokulm1414@gmail.com", // Your email
    pass: "xkeysib-62c02f5e95be4c72a17f4e7a3db4c7b-z5WqRaQNTTFG3P6D", // Brevo free SMTP key
  },
});

// Test connection
transporter.verify((error, success) => {
  if (error) {
    console.error("Email service warning:", error.message);
  } else {
    console.log("✓ Email service ready!");
  }
});

app.post("/api/send-email", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    await transporter.sendMail({
      from: "gokulm1414@gmail.com",
      to: "gokulm1414@gmail.com",
      replyTo: email,
      subject: `New Message from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5;">
          <div style="background: white; padding: 20px; border-radius: 8px;">
            <h2 style="color: #333;">New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Message:</strong></p>
            <p style="background: #f0f0f0; padding: 15px; border-left: 4px solid #8b5cf6; white-space: pre-wrap; border-radius: 4px;">
              ${message}
            </p>
            <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
            <p style="color: #666; font-size: 12px;">Reply to: ${email}</p>
          </div>
        </div>
      `,
    });

    console.log(`Email sent from ${email} - ${name}`);
    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error.message);
    res.status(500).json({ error: "Failed to send email", details: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n✓ Email server running on http://localhost:${PORT}\n`);
});
