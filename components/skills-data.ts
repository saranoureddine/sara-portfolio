export const groups = [
  { id: "core", label: "Core languages", items: ["PHP", "Python"] },
  { id: "additional", label: "Additional languages", items: ["JavaScript", "TypeScript"] },
  { id: "tools", label: "Development tools", items: ["Git", "GitHub", "Docker", "Postman", "Navicat", "Swagger / OpenAPI"] },
] as const;

export type SkillGroup = (typeof groups)[number];
export type Technology = SkillGroup["items"][number];

export type Layer = {
  title: string;
  category: string;
  icon: "browser" | "server" | "database" | "network";
  accent: "mint" | "blue" | "lavender";
  technologies: string[];
};

export const layers: Layer[] = [
  {
    title: "Presentation Layer",
    category: "Frontend Development",
    icon: "browser",
    accent: "mint",
    technologies: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Application Layer",
    category: "Backend Engineering",
    icon: "server",
    accent: "blue",
    technologies: ["Yii2", "Laravel", "FastAPI", "Node.js", "REST APIs", "SQLAlchemy"],
  },
  {
    title: "Data Layer",
    category: "Databases & Storage",
    icon: "database",
    accent: "lavender",
    technologies: ["MySQL", "PostgreSQL", "MongoDB", "SQL", "Database Design", "MinIO"],
  },
  {
    title: "Intelligence Layer",
    category: "Applied AI & Computer Vision",
    icon: "network",
    accent: "mint",
    technologies: ["PyTorch", "NumPy", "Pandas", "Computer Vision", "CVAT"],
  },
];
