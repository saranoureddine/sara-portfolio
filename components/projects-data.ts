export type ProjectRecord = {
  id: string;
  slug: string;
  title: string;
  category: string;
  institution?: string;
  company?: string;
  description: string;
  context?: string;
  status?: string;
  technologies?: readonly string[];
  contributions?: readonly string[];
  image?: string;
  imageCaption?: string;
  gallery: readonly string[];
  repositoryUrl?: string;
  publicUrl?: string;
  cta: string;
};

export type ContributionRecord = {
  id: string;
  slug: string;
  title: string;
  company: string;
  category: string;
  description: string;
  contributions: readonly string[];
  technologies?: readonly string[];
  image?: string;
  imageCaption?: string;
  gallery: readonly string[];
};

// Keep case-study actions disabled for the v1 release until the detailed pages are ready.
// Set to true when the Version 2 case-study routes are published.
export const FEATURED_CASE_STUDIES_ENABLED = false;

export const featuredProjects: readonly ProjectRecord[] = [
  {
    id: "activeannotator",
    slug: "activeannotator-studio",
    title: "ActiveAnnotator Studio",
    category: "Master's Research / Applied AI",
    institution: "EFREI – France",
    description: "A Human-in-the-Loop Active Learning Platform for Pose Estimation and AI-Assisted Annotation.",
    context: "Master's Research Project",
    image: "/images/projects/activeannotator-studio/bbb.png",
    technologies: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "CVAT", "PyTorch", "MinIO"],
    gallery: [],
    cta: "View Case Study",
  },
  {
    id: "raddvia",
    slug: "raddvia-ai",
    title: "Raddvia AI",
    category: "SaaS Product",
    image: "/images/projects/raddvia-ai/cover.webp",
    description: "An intelligent AI-powered email management assistant designed to simplify email organization, communication, and follow-ups.",
    status: "In Development",
    technologies: ["React", "Python", "FastAPI"],
    gallery: [],
    cta: "Explore Project",
  },
  {
    id: "swagger-generator",
    slug: "ai-api-documentation-generator",
    title: "AI-Powered API Documentation Generator",
    category: "Professional Project / AI Integration",
    image: "/images/projects/swagger-generator/cover.png",
    company: "Brainkets — BrainSpace ERP",
    description: "An AI-powered developer tool that analyzes PHP projects and automatically generates Swagger/OpenAPI documentation using the DeepSeek API.",
    context: "Independently developed the frontend and backend.",
    contributions: ["Supported frameworks: PHP, Laravel, Yii2."],
    technologies: ["PHP", "DeepSeek API", "Swagger", "OpenAPI"],
    gallery: [],
    cta: "View Case Study",
  },
  {
    id: "ecommerce",
    slug: "ecommerce-order-tracking",
    title: "Tarkara — E-Commerce and Order Tracking System",
    category: "Bachelor's Senior Project",
    image: "/images/projects/ecommerce-order-tracking/cover.png",
    description: "An e-commerce platform featuring automated warehouse selection based on customer location and inventory availability, integrated with order management and tracking. The system automatically selects the nearest suitable warehouse after the customer provides their delivery address. Customers do not manually select warehouses. Warehouse selection and inventory management are handled by the backend.",
    technologies: ["PHP", "Laravel", "MySQL", "HTML5", "CSS3", "Bootstrap"],
    gallery: [],
    cta: "View Case Study",
  },
];

export const professionalContributions: readonly ContributionRecord[] = [
  {
    id: "brainspace",
    slug: "brainspace-erp",
    title: "BrainSpace ERP",
    company: "Brainkets",
    category: "Enterprise Software",
    image: "/images/projects/brainspace-erp/cover.webp",
    imageCaption: "Product visual — Source: BrainSpace official website.",
    description: "Contributed to enterprise modules and complex business workflows.",
    contributions: [
      "HR module backend development",
      "Forex trading and account management workflows",
      "Complete Dynamic Form Builder backend",
      "E-commerce backend APIs",
      "AI-powered Swagger documentation automation",
    ],
    technologies: ["PHP", "Yii2", "React", "Next.js", "JavaScript", "SQL", "REST APIs"],
    gallery: [],
  },
  {
    id: "beeflex",
    slug: "beeflex",
    title: "BeeFlex",
    company: "Brainkets",
    category: "Project Management System",
    image: "/images/projects/bflex/cover.webp",
    imageCaption: "Product logo — BeeFlex.",
    description: "Extended and maintained an existing project management platform.",
    contributions: [
      "Backend feature development",
      "Project creation and dashboard functionality",
      "Web frontend improvements",
      "Bug fixing and maintenance",
    ],
    technologies: ["PHP", "Yii2", "React", "Next.js", "JavaScript", "SQL", "REST APIs"],
    gallery: [],
  },
  {
    id: "violet-ecommerce",
    slug: "violet-ecommerce",
    title: "Rozana",
    company: "Violet Programming",
    category: "E-Commerce Web Application — Internship Project",
    image: "/images/projects/violet-ecommerce/cover.png",
    imageCaption: "Rozana — Jewelry e-commerce application.",
    description: "Developed a full-stack jewelry e-commerce application.",
    contributions: [
      "Responsive storefront development",
      "Product browsing and shopping cart",
      "Order management",
      "Backend development",
    ],
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap"],
    gallery: [],
  },
];
