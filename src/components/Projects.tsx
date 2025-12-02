import { motion } from "framer-motion";
import { projects } from "../data/portfolio";
import { Github, ExternalLink } from "lucide-react";

export const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Portfolio</span>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -12 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
              className="project-card"
            >
              <div style={{ overflow: "hidden" }}>
                <img src={project.image} alt={project.title} className="project-img" />
              </div>
              
              <div className="project-content">
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>{project.title}</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "1.5rem", lineHeight: "1.6" }}>
                  {project.description}
                </p>
                
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="tag">#{tag}</span>
                  ))}
                </div>

                <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
                  <motion.a 
                    href={project.links.repo} 
                    className="btn btn-outline" 
                    style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github size={16} /> Code
                  </motion.a>
                  <motion.a 
                    href={project.links.demo} 
                    className="btn btn-primary" 
                    style={{ padding: "0.5rem 1rem", fontSize: "0.8rem" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink size={16} /> Live
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
