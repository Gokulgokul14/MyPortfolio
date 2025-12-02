import { motion } from "framer-motion";
import { ArrowRight, Mail, Code2, Database, Server, Globe } from "lucide-react";

export const Hero = () => {
  // Floating animation variant for icons
  const floatingIcon = {
    initial: { y: 0 },
    animate: (i: number) => ({
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
        delay: i * 0.5, // Stagger the float
      },
    }),
  };

  return (
    <section className="hero-section hero-centered">
      {/* Moving Gradient Background */}
      <div className="hero-glow-bg"></div>

      <div className="container" style={{ position: "relative", zIndex: 10 }}>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-content-centered"
        >
          <motion.h3
            className="hero-title-large"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Building <span className="text-gradient">Scalable</span> <br />
            Web Solutions.
          </motion.h3>
          
          <motion.p 
            className="hero-desc-centered"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            I'm <strong>Gokul</strong>, a Full Stack Developer specializing in 
            <strong> Java Spring Boot</strong> and <strong>React</strong>. 
            I build accessible, pixel-perfect, and performant web applications.
          </motion.p>
          
          <motion.div 
            className="hero-buttons-centered"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.a 
              href="#projects" 
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work <ArrowRight size={18} />
            </motion.a>
            <motion.a 
              href="#contact" 
              className="btn btn-outline"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me <Mail size={18} />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Bottom Tech Ticker */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="tech-ticker-wrapper"
        >
          <p className="ticker-label">Powering apps with</p>
          <div className="tech-icons-row">
            {[
              { Icon: Code2, label: "React" },
              { Icon: Server, label: "Spring Boot" },
              { Icon: Database, label: "MySQL" },
              { Icon: Globe, label: "REST APIs" }
            ].map((item, index) => (
              <motion.div 
                key={index}
                custom={index}
                variants={floatingIcon}
                initial="initial"
                animate="animate"
                whileHover={{ scale: 1.1, color: "#fff", borderColor: "rgba(139, 92, 246, 0.5)" }}
                className="tech-icon-item"
              >
                <item.Icon size={20} /> {item.label}
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
