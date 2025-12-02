import { motion } from "framer-motion";
import { education } from "../data/portfolio";
import { GraduationCap } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">About Me</span>
          <h2 className="section-title">Who I Am</h2>
        </div>

        <div style={{ display: "grid", gap: "4rem", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{ fontSize: "1.5rem", marginBottom: "1.5rem" }}>
              Passionate about creating <br />
              <span className="text-gradient">impactful web solutions.</span>
            </h3>
            <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>
              As a fresh graduate with a strong foundation in computer science, I bridge the gap between 
              robust backend logic and intuitive frontend design. I thrive on solving complex problems 
              and learning new technologies.
            </p>
            <p style={{ color: "var(--text-muted)" }}>
              When I'm not coding, you can find me exploring new UI trends, contributing to open source, 
              or optimizing algorithms for fun.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <GraduationCap className="text-gradient" /> Education
            </h3>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {education.map((edu, index) => (
                <motion.div 
                  key={index} 
                  className="card" 
                  style={{ padding: "1.5rem" }}
                  whileHover={{ 
                    scale: 1.02, 
                    borderColor: "rgba(139, 92, 246, 0.4)",
                    backgroundColor: "rgba(24, 24, 27, 0.8)" 
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span style={{ fontSize: "0.85rem", color: "var(--primary)", fontWeight: "600" }}>{edu.year}</span>
                  <h4 style={{ fontSize: "1.1rem", margin: "0.5rem 0" }}>{edu.degree}</h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>{edu.school}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
