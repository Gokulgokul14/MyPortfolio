import { Github, Linkedin, Mail, Twitter, Code2, Database, Terminal, Palette } from "lucide-react";

export const personalInfo = {
  name: "Gokul",
  role: "Frontend Developer & UI Designer",
  bio: "I craft pixel-perfect, engaging, and accessible digital experiences. As a passionate fresher, I bridge the gap between design and engineering with clean code and creative problem-solving.",
  email: "gokulm1414@gmail.com",
  socials: [
    {
      name: "GitHub",
      icon: Github,
      url: "https://github.com/Gokulgokul14",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/in/gokul-m-3b3679237",
    },
    {
      name: "Twitter",
      icon: Twitter,
      url: "https://twitter.com",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:gokulm1414@gmail.com",
    },
  ],
};

export const skills = [
  {
    category: "Frontend",
    icon: Code2,
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: Database,
    items: ["Java", "Spring Boot", "Node.js", "REST APIs", "MySQL"],
  },
  {
    category: "Tools",
    icon: Terminal,
    items: ["Git", "VS Code", "Docker", "Postman"],
  },
];

export const projects = [
  {
    id: 1,
    title: "E-Commerce Website",
    description: "A robust full-stack e-commerce platform featuring user authentication, product management, shopping cart functionality, and secure checkout.",
    tags: ["React", "Spring Boot", "MySQL", "Java"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2664&auto=format&fit=crop",
    links: {
      demo: "#",
      repo: "https://github.com/Gokulgokul14/E-Commerce-Website",
    },
  },
  {
    id: 2,
    title: "Food Ordering Website",
    description: "An intuitive food delivery application allowing users to browse menus, customize orders, and track deliveries with a seamless user interface.",
    tags: ["React", "Spring Boot", "MySQL", "Java"],
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop",
    links: {
      demo: "#",
      repo: "https://github.com/Gokulgokul14/Food-ordering-website",
    },
  },
  {
    id: 3,
    title: "Movies Trailer Website",
    description: "A responsive movie discovery platform that showcases trending movie trailers, ratings, and plot summaries using the TMDB API.",
    tags: ["HTML", "CSS", "JavaScript", "API"],
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2525&auto=format&fit=crop",
    links: {
      demo: "#",
      repo: "#",
    },
  },
];

export const education = [
  {
    degree: "Bachelor of Technology in Computer Science",
    school: "R P Sarathy Institute of Technology",
    year: "2021 - 2025",
    description: "Graduated with First Class Honors. Specialized in Web Technologies and Human-Computer Interaction.",
  },
  {
    degree: "Full Stack Web Development Certification",
    school: "Accord Infomatrics",
    year: "2025",
    description: "Intensive 6months course covering Java full stack, system design, and agile methodologies.",
  },
];
