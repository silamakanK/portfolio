const experience = "/about#experience";
const streemi = "/projects/streemi";
const mobili = "/projects/mobili";

const skill = (name, label, href, icon) => ({
  name,
  ...(icon ? { icon } : {}),
  contexts: [{ label: { fr: label, en: label }, href }],
});

export const skills = [
  {
    id: "frontend",
    items: [
      skill("React", "Mobili · interface", mobili, "React"),
      skill("Next.js", "NutriSmart", "/projects/nutrismart", "Next.js"),
      skill("TypeScript", "NutriSmart", "/projects/nutrismart", "TypeScript"),
    ],
  },
  {
    id: "backend",
    items: [
      skill("Node.js / Express", "Mobili · API", mobili, "Node.js"),
      skill("Ruby on Rails", "Akilee · API REST", experience, "Ruby on Rails"),
    ],
  },
  {
    id: "databases",
    items: [
      skill("PostgreSQL", "Mobili · Streemi", streemi, "PostgreSQL"),
      skill("Redis", "Soelog · cache", experience),
    ],
  },
  {
    id: "quality",
    items: [
      skill("Jest", "Mobili · tests automatisés", mobili, "Jest"),
      skill("RSpec", "Akilee · tests unitaires", experience),
      skill("PHPUnit", "Streemi · 100+ tests", streemi),
    ],
  },
  {
    id: "devops",
    items: [
      skill("Docker", "Mobili · Streemi", streemi, "Docker"),
      skill("GitHub Actions", "CI/CD · Mobili et Streemi", streemi),
      skill("AWS EC2", "Streemi · déploiement", streemi),
      skill("Vercel", "Portfolio · NutriSmart", "/projects/nutrismart"),
    ],
  },
  {
    id: "ai",
    items: [
      skill("Intégration d’API LLM (OpenAI, Gemini)", "NutriSmart · Streemi", streemi),
    ],
  },
];

export const additionalSkills = [
  "PHP / Symfony",
  "Java / Spring Boot",
  "Angular",
];
