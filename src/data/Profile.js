export const experiences = [
  {
    year: "2026", company: "MobiArchitects",
    logo: "/images/mobiarchitects.png", role: "Développeur Full Stack – Stage PFE",
    summary: "Global HSE Suite, plateforme SaaS multi-tenant de conformité HSE.",
    tasks: [
      "Développement des modules de gestion des exigences, d’évaluation de conformité et de suivi des actions correctives.",
      "Création des interfaces Next.js en TypeScript et des API REST en .NET 8.",
      "Mise en œuvre de l’authentification et du contrôle d’accès avec une architecture BFF, des jetons JWT et des rôles RBAC.",
      "Intégration d’un assistant IA basé sur OpenAI avec une architecture RAG."
    ],
    stack: ["Next.js", "TypeScript", ".NET 8", "SQL Server", "Azure"]
  },
  {
    year: "2025", company: "NORSYS AFRIQUE",
    logo: "/images/norsys-afrique.png", role: "Développeur Full Stack – Stage",
    summary: "RentHub, application de gestion de location de véhicules.",
    tasks: [
      "Développement des fonctionnalités de location avec Spring Boot et Angular, des notifications en temps réel et des rapports PDF.",
      "Gestion de l’authentification unique et des rôles avec Keycloak.",
      "Conteneurisation avec Docker et intégration continue sur GitLab au sein d’une équipe Agile/Scrum."
    ],
    stack: ["Java", "Spring Boot", "Angular", "PostgreSQL", "Keycloak", "Docker", "GitLab CI/CD"]
  },
  {
    year: "2024", company: "BC SKILLS",
    logo: "/images/bc-skills.png", role: "Stagiaire en Analyse Fonctionnelle ERP",
    summary: "Analyse des processus d’achat et de gestion des stocks dans l’ERP Business Suite.",
    tasks: ["Analyse des besoins et modélisation UML des processus.", "Conception des entités métier et intégration dans Business Suite."],
    stack: ["UML", "ERP Business Suite"]
  }
];

export const skills = {
  Backend: ["Java", "Spring Boot", ".NET / ASP.NET Core", "API REST", "Node.js", "Keycloak"],
  Frontend: ["React", "Next.js", "TypeScript", "Angular"],
  "Bases de données": ["SQL Server", "PostgreSQL", "MySQL", "MongoDB"],
  "Cloud & DevOps": ["Azure", "Docker", "GitLab CI/CD"],
  IA: ["OpenAI", "Architecture RAG", "TensorFlow"]
};
