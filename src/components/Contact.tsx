import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { personalInfo } from "../data/portfolio";
import { Send, Mail, MapPin } from "lucide-react";

// Initialize EmailJS with your public key
emailjs.init("C0iXtNh520o1YukwG");

export const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("idle");
    setErrorMsg("");

    try {
      const result = await emailjs.send(
        "service_992fd5p", // Your service ID
        "template_v6n7e8n", // Your template ID
        {
          to_email: personalInfo.email,
          from_name: name,
          from_email: email,
          message: message,
          reply_to: email,
        }
      );

      console.log("Email sent successfully:", result);
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to send email. Please try again.";
      console.error("EmailJS Error:", error);
      setErrorMsg(errorMessage);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="section" style={{ background: "rgba(255,255,255,0.02)" }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get in Touch</span>
          <h2 className="section-title">Let's Work Together</h2>
        </div>

        <div style={{ display: "grid", gap: "3rem", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Contact Information</h3>
            <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, 
              I'll try my best to get back to you!
            </p>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <motion.div 
                className="card"
                style={{ padding: "1rem", display: "flex", alignItems: "center", gap: "1rem", border: "none", background: "transparent" }}
                whileHover={{ x: 10 }}
              >
                <div style={{ padding: "0.75rem", background: "rgba(139, 92, 246, 0.1)", borderRadius: "50%", color: "var(--primary)" }}>
                  <Mail size={20} />
                </div>
                <div>
                  <span style={{ display: "block", fontSize: "0.85rem", color: "var(--text-muted)" }}>Email</span>
                  <a href={`mailto:${personalInfo.email}`} style={{ fontSize: "1rem", fontWeight: "500" }}>{personalInfo.email}</a>
                </div>
              </motion.div>
              
              <motion.div 
                className="card"
                style={{ padding: "1rem", display: "flex", alignItems: "center", gap: "1rem", border: "none", background: "transparent" }}
                whileHover={{ x: 10 }}
              >
                <div style={{ padding: "0.75rem", background: "rgba(236, 72, 153, 0.1)", borderRadius: "50%", color: "var(--secondary)" }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <span style={{ display: "block", fontSize: "0.85rem", color: "var(--text-muted)" }}>Location</span>
                  <span style={{ fontSize: "1rem", fontWeight: "500" }}>India</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.form 
            className="card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="form-group">
              <input
                type="text"
                placeholder="Your Name"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                placeholder="Your Email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                rows={4}
                placeholder="Your Message"
                className="form-input"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
            </div>
            <motion.button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: "100%" }}
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isLoading ? "Sending..." : "Send Message"}
              <motion.span
                style={{ display: "inline-block", marginLeft: "8px" }}
                whileHover={{ x: 5, y: -5 }}
              >
                <Send size={18} />
              </motion.span>
            </motion.button>
            
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  padding: "1rem",
                  borderRadius: "0.5rem",
                  background: "rgba(34, 197, 94, 0.1)",
                  color: "#22c55e",
                  textAlign: "center",
                  marginTop: "1rem"
                }}
              >
                Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}
            
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  padding: "1rem",
                  borderRadius: "0.5rem",
                  background: "rgba(239, 68, 68, 0.1)",
                  color: "#ef4444",
                  textAlign: "center",
                  marginTop: "1rem"
                }}
              >
                Failed to send message. {errorMsg ? `Error: ${errorMsg}` : "Please try again or email directly."}
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};
