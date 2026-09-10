export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'frontend' | 'backend' | 'fullstack' | 'automation' | 'systems';
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  role: string;
  duration: string;
}

export const projectsData: Project[] = [
  {
    id: "barbero",
    title: "BARBERO — SaaS Multi-tenant",
    description: "Plataforma B2B SaaS integral desarrollada para optimizar la operativa de barberías y erradicar las inasistencias de clientes. Subdominios dinámicos por sede ({slug}.barbero.co), reservas 24/7 con prepago obligatorio, modo TV con cola en vivo, cobro dividido (split-payment), arqueo a ciegas y liquidación automatizada de comisiones.",
    tags: ["Next.js 14", "TypeScript", "PostgreSQL", "Prisma ORM", "Tailwind CSS", "Resend", "JWT/RBAC", "Multi-tenant"],
    category: "fullstack",
    demoUrl: "https://barbero.joshual.tech",
    featured: true,
    role: "Full Stack Developer (Desarrollo Individual / Solo)",
    duration: "Activo / En producción"
  },
  {
    id: "securenova",
    title: "SecureNova",
    description: "Plataforma corporativa y sistema de gestión operativa (CMS/CRM a medida) para servicios de seguridad privada, control de accesos y logística preventiva en Colombia.",
    tags: ["Next.js", "React 19", "TypeScript", "TailwindCSS v4", "Prisma ORM", "Auth.js v5", "Cloudinary", "Resend"],
    category: "fullstack",
    demoUrl: "https://securenova-ashy.vercel.app/",
    featured: true,
    role: "Full Stack Developer",
    duration: "3 meses"
  },
  {
    id: "sistema-emisora-radio",
    title: "Plataforma para Emisora de Radio",
    description: "Desarrollo completo (Full Stack) e implementación del sistema público de noticias, transmisión radial interactiva y panel administrativo de la emisora La Voz Del Rey Eterno.",
    tags: ["Next.js", "TypeScript", "Laravel", "PostgreSQL", "REST API", "TailwindCSS"],
    category: "fullstack",
    demoUrl: "https://lavozdelreyeterno.org",
    featured: true,
    role: "Full Stack Developer",
    duration: "4 meses"
  },
  {
    id: "plataforma-educativa-manantial",
    title: "Plataforma Educativa Manantial",
    description: "Diseño de la landing page promocional y arquitectura de integración para un sistema de gestión escolar y aula virtual extendida basada en Moodle.",
    tags: ["Next.js", "TypeScript", "TailwindCSS", "Moodle API", "Framer Motion"],
    category: "fullstack",
    demoUrl: "https://manantial-seven.vercel.app/",
    featured: true,
    role: "Full Stack Developer",
    duration: "2 meses"
  },
  {
    id: "portafolio-personal-3d",
    title: "Portafolio Profesional",
    description: "Vitrina digital construida con un diseño minimalista plano, soporte multilingüe ES/EN y optimizaciones de rendimiento estático.",
    tags: ["Next.js", "TypeScript", "Vanilla CSS", "Framer Motion", "Vercel"],
    category: "fullstack",
    githubUrl: "https://github.com/JoshuaLeonK/portfolio",
    demoUrl: "https://github.com/JoshuaLeonK/portfolio",
    featured: true,
    role: "Full Stack Developer",
    duration: "1 semana"
  }
];

export const skillsData = {
  backend: [
    { name: "Node.js / Express", level: "Avanzado" },
    { name: ".NET / C#", level: "Intermedio" },
    { name: "Laravel (PHP)", level: "Avanzado" },
    { name: "APIs RESTful", level: "Experto" },
    { name: "Autenticación (JWT, OAuth)", level: "Avanzado" },
    { name: "Arquitectura de Software", level: "Intermedio" }
  ],
  frontend: [
    { name: "React.js", level: "Avanzado" },
    { name: "Next.js", level: "Avanzado" },
    { name: "TypeScript", level: "Avanzado" },
    { name: "HTML5 / Vanilla CSS", level: "Experto" },
    { name: "Framer Motion", level: "Intermedio" }
  ],
  databases: [
    { name: "PostgreSQL", level: "Avanzado" },
    { name: "SQL (Consultas & Procedimientos)", level: "Avanzado" },
    { name: "MySQL / MariaDB", level: "Avanzado" },
    { name: "MongoDB", level: "Intermedio" },
    { name: "Optimización de Consultas", level: "Intermedio" },
    { name: "Diseño de Esquemas", level: "Avanzado" }
  ],
  automation: [
    { name: "Web Scraping (Puppeteer)", level: "Avanzado" },
    { name: "Integración de Webhooks", level: "Avanzado" },
    { name: "Cron Jobs & Tareas Programadas", level: "Avanzado" },
    { name: "Automatización de Workflows", level: "Avanzado" }
  ],
  tools: [
    { name: "Git / GitHub", level: "Avanzado" },
    { name: "Docker", level: "Intermedio" },
    { name: "Vercel / VPS Linux", level: "Avanzado" },
    { name: "Postman", level: "Avanzado" },
    { name: "Inglés (Lectura Técnica / A2)", level: "Intermedio" }
  ]
};
