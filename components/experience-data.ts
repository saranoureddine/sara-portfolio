export type ExperienceContribution = {
  title: string;
  description: string;
};

export type ExperienceRecord = {
  id: "brainkets" | "efrei" | "teaching" | "violet";
  file: string;
  company: string;
  role: string;
  period: string;
  location: string;
  category: string;
  description: string;
  contributions: readonly ExperienceContribution[];
  technologies: readonly string[];
  technologyLabel?: string;
};

export const experiences: readonly ExperienceRecord[] = [
  {
    id: "brainkets",
    file: "brainkets.md",
    company: "Brainkets",
    role: "Full-Stack Web Developer",
    period: "Aug 2025 – Jul 2026",
    location: "Tyre, Lebanon",
    category: "Industry Experience",
    description: "Developed enterprise web applications with a primary focus on backend engineering, alongside frontend development and full-stack integration.",
    contributions: [
      { title: "ERP System", description: "HR, payroll, and dynamic form builder modules." },
      { title: "BFlex — Project Management", description: "Project creation, dashboards, and backend functionality." },
      { title: "Forex Platform", description: "Trading accounts, transactions, and financial operations." },
      { title: "E-Commerce", description: "End-to-end frontend and backend development, including order management and tracking." },
    ],
    technologies: ["PHP", "Yii2", "JavaScript", "React", "Next.js", "SQL", "REST APIs"],
  },
  {
    id: "efrei",
    file: "efrei.md",
    company: "EFREI – Grande école du numérique",
    role: "AI & Data Research Intern",
    period: "Apr 2026 – Aug 2026",
    location: "Villejuif, France",
    category: "Research Experience",
    description: "Developed ActiveAnnotator Studio, a Human-in-the-Loop platform for active learning in pose estimation.",
    contributions: [
      { title: "Platform Engineering", description: "End-to-end architecture and full-stack development." },
      { title: "Applied AI", description: "Computer vision integration and AI-assisted annotation." },
      { title: "Research", description: "Active Learning experiments, system validation, and model evaluation." },
    ],
    technologies: ["Python", "Next.js", "TypeScript", "FastAPI", "PostgreSQL", "CVAT", "MinIO", "PyTorch"],
  },
  {
    id: "teaching",
    file: "teaching.md",
    company: "Amjad Institute",
    role: "IT Instructor",
    period: "Jan 2024 – Apr 2026",
    location: "Tyre, Lebanon",
    category: "Teaching Experience",
    technologyLabel: "TECHNOLOGIES & SUBJECTS TAUGHT",
    description: "Taught information technology and software development fundamentals to undergraduate students.",
    contributions: [
      { title: "Programming", description: "Programming fundamentals and web development." },
      { title: "Computer Systems", description: "Databases, information systems, and networking." },
      { title: "Practical Learning", description: "Lectures, exercises, and student projects." },
    ],
    technologies: ["PHP", "HTML", "CSS", "Databases", "SQL", "Computer Networks", "Information Systems", "Event-Driven Programming"],
  },
  {
    id: "violet",
    file: "violet.md",
    company: "Violet Programming",
    role: "Full-Stack Developer Intern",
    period: "Jan 2024 – May 2024",
    location: "Tyre, Lebanon",
    category: "Industry Internship",
    description: "Developed client websites and an e-commerce application within an Agile development team.",
    contributions: [
      { title: "Frontend Development", description: "Responsive websites and user interfaces." },
      { title: "Backend Development", description: "PHP/MySQL functionality and user authentication." },
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "Bootstrap"],
  },
];
