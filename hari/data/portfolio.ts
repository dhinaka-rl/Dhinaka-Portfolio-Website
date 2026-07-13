export const profile = {
  name: "Dhinaka R",
  roles: [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Database Developer",
  ],
  experienceLevel: "Fresher",
  bio: "I build modern, scalable, and responsive web applications using the latest frontend, backend, and database technologies to deliver fast, reliable, and user-focused digital experiences.",
  contactCta:
    "Let's build modern, scalable, and impactful web applications together.",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const heroFloatingTech = [
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "JavaScript",
  "TypeScript",
  "GitHub",
  "VS Code",
  "Docker",
  "AI",
];

export const aboutStats = [
  { value: "15+", label: "Personal Projects" },
  { value: "1000+", label: "Hours of Learning" },
  { value: "12+", label: "Technologies Learned" },
];

export const aboutTraits = [
  "Continuous Learning",
  "Problem Solver",
  "Clean Code Enthusiast",
];

export interface SkillCategory {
  title: string;
  eyebrow: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    eyebrow: "01",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    eyebrow: "02",
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    eyebrow: "03",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Programming Languages",
    eyebrow: "04",
    skills: ["Python", "Java", "C", "C++"],
  },
  {
    title: "Tools",
    eyebrow: "05",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Figma"],
  },
  {
    title: "AI Tools",
    eyebrow: "06",
    skills: ["ChatGPT", "Claude", "Gemini", "GitHub Copilot"],
  },
];

export const journey = {
  role: "Full Stack Developer",
  level: "Fresher",
  responsibilities: [
    "Developed responsive frontend applications using React.js and Next.js",
    "Built REST APIs using Node.js and Express.js",
    "Designed and managed MongoDB and MySQL databases",
    "Created full-stack CRUD applications",
    "Focused on responsive UI, clean architecture, and performance optimization",
    "Continuously learning modern web technologies",
  ],
};

export interface Project {
  title: string;
  stack: string;
  description: string;
  accent: "indigo" | "teal" | "amber";
}

export const projects: Project[] = [
  {
    title: "Portfolio Website",
    stack: "Next.js + React + TypeScript",
    description: "Modern premium portfolio with smooth animations.",
    accent: "indigo",
  },
  {
    title: "Full Stack E-Commerce Website",
    stack: "React + Node.js + MongoDB",
    description:
      "Complete shopping experience with authentication and admin dashboard.",
    accent: "teal",
  },
  {
    title: "Task Management Application",
    stack: "React + Express.js + MongoDB",
    description: "CRUD application with authentication and responsive UI.",
    accent: "amber",
  },
  {
    title: "Student Management System",
    stack: "Node.js + Express.js + MySQL",
    description: "Database-driven application with full CRUD functionality.",
    accent: "indigo",
  },
];

export const services = [
  {
    title: "Frontend Development",
    description: "Responsive, accessible interfaces built with React and Next.js.",
  },
  {
    title: "Backend Development",
    description: "Reliable REST APIs and server logic with Node.js and Express.",
  },
  {
    title: "Full Stack Web Development",
    description: "End-to-end applications connecting UI, API, and database.",
  },
  {
    title: "REST API Development",
    description: "Clean, documented APIs designed for real-world clients.",
  },
  {
    title: "Database Design",
    description: "Schema design and data modeling in MongoDB and MySQL.",
  },
  {
    title: "Responsive Website Development",
    description: "Pixel-considered layouts that work on any screen size.",
  },
];

export const heroStats = [
  { value: "15+", label: "Projects" },
  { value: "12+", label: "Technologies" },
  { value: "1000+", label: "Learning Hours" },
  { value: "100%", label: "Passion for Development" },
];
