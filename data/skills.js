const aboutExperience = "/about#experience";

export const skills = [
  {
    id: "backend",
    items: [
      { name: "Node.js / Express", icon: "Node.js", contexts: [{ label: { fr: "Mobili · API de réservation", en: "Mobili · booking API" }, href: "/projects/mobili" }] },
      { name: "Ruby on Rails", icon: "Ruby on Rails", contexts: [{ label: { fr: "Akilee · stage backend", en: "Akilee · backend internship" }, href: aboutExperience }] },
      { name: "PHP", icon: "PHP", contexts: [{ label: { fr: "Soelog · stage full stack", en: "Soelog · full-stack internship" }, href: aboutExperience }] },
      { name: "Symfony", icon: "Symfony", contexts: [{ label: { fr: "Streemi · plateforme de streaming", en: "Streemi · streaming platform" }, href: "/projects/streemi" }] },
      { name: { fr: "API REST", en: "REST API" }, contexts: [
        { label: { fr: "Akilee · API consommée par React", en: "Akilee · API consumed by React" }, href: aboutExperience },
        { label: { fr: "Soelog · intégration de services tiers", en: "Soelog · third-party service integrations" }, href: aboutExperience },
        { label: { fr: "Mobili · API de réservation", en: "Mobili · booking API" }, href: "/projects/mobili" },
      ] },
    ],
  },
  {
    id: "frontend",
    items: [
      { name: "Next.js", icon: "Next.js", contexts: [{ label: { fr: "NutriSmart", en: "NutriSmart" }, href: "/projects/nutrismart" }] },
      { name: "React", icon: "React", contexts: [
        { label: { fr: "Akilee · frontend consommant les API", en: "Akilee · API-consuming frontend" }, href: aboutExperience },
        { label: { fr: "Mobili · interface React documentée", en: "Mobili · documented React interface" }, href: "/projects/mobili" },
      ] },
      { name: "TypeScript", icon: "TypeScript", contexts: [{ label: { fr: "NutriSmart", en: "NutriSmart" }, href: "/projects/nutrismart" }] },
      { name: "JavaScript", icon: "JavaScript", contexts: [
        { label: { fr: "Wave Transport", en: "Wave Transport" }, href: aboutExperience },
        { label: { fr: "Soelog", en: "Soelog" }, href: aboutExperience },
      ] },
      { name: "HTML / CSS", icon: "HTML5", contexts: [{ label: { fr: "Soelog · interfaces web", en: "Soelog · web interfaces" }, href: aboutExperience }] },
    ],
  },
  {
    id: "databases",
    items: [
      { name: "PostgreSQL", icon: "PostgreSQL", contexts: [
        { label: { fr: "Mobili · Neon", en: "Mobili · Neon" }, href: "/projects/mobili" },
        { label: { fr: "Wave Transport · Supabase", en: "Wave Transport · Supabase" }, href: aboutExperience },
        { label: { fr: "Streemi", en: "Streemi" }, href: "/projects/streemi" },
      ] },
      { name: "SQL", contexts: [{ label: { fr: "Soelog · optimisation de requêtes", en: "Soelog · query optimisation" }, href: aboutExperience }] },
      { name: "Redis", contexts: [{ label: { fr: "Soelog · mise en cache", en: "Soelog · caching" }, href: aboutExperience }] },
      { name: "Supabase", contexts: [
        { label: { fr: "Wave Transport", en: "Wave Transport" }, href: aboutExperience },
        { label: { fr: "NutriSmart", en: "NutriSmart" }, href: "/projects/nutrismart" },
      ] },
      { name: { fr: "Modélisation de bases de données", en: "Database modelling" }, contexts: [
        { label: { fr: "Mobili · diagramme de classes", en: "Mobili · class diagram" }, href: "/projects/mobili" },
        { label: { fr: "Streemi · entités Doctrine", en: "Streemi · Doctrine entities" }, href: "/projects/streemi" },
      ] },
    ],
  },
  {
    id: "quality",
    items: [
      { name: "Jest / Supertest", icon: "Jest", contexts: [{ label: { fr: "Mobili · tests API", en: "Mobili · API tests" }, href: "/projects/mobili" }] },
      { name: "RSpec", contexts: [{ label: { fr: "Akilee · tests unitaires", en: "Akilee · unit tests" }, href: aboutExperience }] },
      { name: "Git", icon: "Git", contexts: [
        { label: { fr: "Akilee", en: "Akilee" }, href: aboutExperience },
        { label: { fr: "Soelog", en: "Soelog" }, href: aboutExperience },
      ] },
      { name: { fr: "Revues de code", en: "Code reviews" }, contexts: [
        { label: { fr: "Akilee", en: "Akilee" }, href: aboutExperience },
        { label: { fr: "Soelog", en: "Soelog" }, href: aboutExperience },
      ] },
    ],
  },
  {
    id: "devops",
    items: [
      { name: "Docker", icon: "Docker", contexts: [
        { label: { fr: "Mobili", en: "Mobili" }, href: "/projects/mobili" },
        { label: { fr: "NutriSmart", en: "NutriSmart" }, href: "/projects/nutrismart" },
        { label: { fr: "Streemi", en: "Streemi" }, href: "/projects/streemi" },
      ] },
      { name: "GitHub Actions", contexts: [{ label: { fr: "Mobili · CI et déploiement", en: "Mobili · CI and deployment" }, href: "/projects/mobili" }] },
      { name: "Vercel", contexts: [
        { label: { fr: "Mobili", en: "Mobili" }, href: "/projects/mobili" },
        { label: { fr: "NutriSmart", en: "NutriSmart" }, href: "/projects/nutrismart" },
      ] },
      { name: "Render", contexts: [{ label: { fr: "Mobili · backend", en: "Mobili · backend" }, href: "/projects/mobili" }] },
      { name: "SonarCloud", contexts: [{ label: { fr: "Mobili · analyse du code", en: "Mobili · code analysis" }, href: "/projects/mobili" }] },
      { name: "Sentry et UptimeRobot", contexts: [{ label: { fr: "Mobili · suivi cité dans le CV", en: "Mobili · monitoring listed in the CV" }, href: "/projects/mobili" }] },
    ],
  },
];

export const additionalSkills = [
  "Java / Spring Boot",
  "Angular",
  "Laravel",
  "Kubernetes",
  "Ansible",
];
