import { personalInfo } from "../data/portfolio";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ marginBottom: "1rem" }}>
          <span style={{ fontSize: "1.25rem", fontWeight: "700" }}>Gokul<span className="text-gradient">.dev</span></span>
        </div>
        <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
      </div>
    </footer>
  );
};
