import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    description: "Construccion de interfaces responsivas, accesibles y mantenibles.",
    skills: [
      { name: "HTML5", level: "Practical Experience" },
      { name: "CSS3", level: "Practical Experience" },
      { name: "JavaScript", level: "Practical Experience" },
      { name: "TypeScript", level: "Learning" },
      { name: "React", level: "Practical Experience" },
      { name: "Next.js", level: "Learning" },
    ],
  },
  {
    title: "Backend",
    description: "APIs, autenticacion y logica de servidor para proyectos web.",
    skills: [
      { name: "Node.js", level: "Practical Experience" },
      { name: "Express", level: "Practical Experience" },
      { name: "PHP", level: "Learning" },
      { name: "REST APIs", level: "Practical Experience" },
      { name: "JSON", level: "Practical Experience" },
      { name: "Async/Await", level: "Practical Experience" },
    ],
  },
  {
    title: "Databases",
    description: "Modelado y uso de bases de datos para sistemas reales.",
    skills: [
      { name: "MySQL", level: "Learning" },
      { name: "MariaDB", level: "Learning" },
      { name: "MongoDB", level: "Basic" },
    ],
  },
  {
    title: "Web Servers and Security",
    description: "Configuracion, despliegue y proteccion basica de aplicaciones.",
    skills: [
      { name: "Git", level: "Practical Experience" },
      { name: "Nginx", level: "Learning" },
      { name: "Web Security", level: "Learning" },
      { name: "Fetch", level: "Practical Experience" },
    ],
  },
];
