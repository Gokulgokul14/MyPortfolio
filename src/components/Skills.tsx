import { motion } from "framer-motion";
import { skills } from "../data/portfolio";
import { Code2, Database, Palette, Terminal } from "lucide-react";

const iconMap: any = {
  Frontend: Code2,
  Backend: Database,
  Design: Palette,
  Tools: Terminal
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
};

export const Skills = () => {
  return (
    <section id="skills" className="section" style={{ background: "rgba(255,255,255,0.02)" }}>
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">My Arsenal</span>
          <h2 className="section-title">Skills & Technologies</h2>
        </div>

        <div className="skills-grid">
          {skills.map((skillGroup, index) => {
            const Icon = iconMap[skillGroup.category] || Code2;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ 
                  y: -10, 
                  boxShadow: "0 20px 40px -15px rgba(139, 92, 246, 0.2)",
                  borderColor: "rgba(139, 92, 246, 0.5)"
                }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 300 }}
                className="card"
                style={{ cursor: "default", textAlign: "center", padding: "2rem" }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                  <div style={{ padding: "0.5rem", borderRadius: "8px", background: "rgba(139, 92, 246, 0.1)", color: "var(--primary)" }}>
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: "1.1rem", margin: 0 }}>{skillGroup.category}</h3>
                </div>
                
                <motion.div 
                  style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem" }}
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {skillGroup.items.map((item, idx) => (
                    <motion.span 
                      key={idx} 
                      className="skill-pill"
                      variants={itemVariants}
                      whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.15)", color: "#fff" }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
