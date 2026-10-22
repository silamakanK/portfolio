export const profile = {
  name: "Silamakan KAMISSOKO",
  contact: {
    email: "silamakankamissoko@gmail.com",
    phone: "+33 7 58 40 21 29",
    phoneHref: "tel:+33758402129",
    whatsappHref: "https://wa.me/33758402129",
    location: { fr: "Paris, Île-de-France", en: "Paris, Île-de-France" },
  },
  role: {
    fr: "Développeur Full Stack",
    en: "Full-Stack Developer",
  },
  degree: {
    fr: "Diplômé Bac+5 · EEMI Paris",
    en: "Bac+5 Graduate · EEMI Paris",
  },
  availability: {
    fr: "Ouvert aux opportunités professionnelles · Disponible immédiatement pour un stage, un CDI ou un CDD",
    en: "Open to professional opportunities · Available immediately for an internship, permanent or fixed-term contract",
  },
  experiences: [
    {
      company: "Wave Transport",
      period: { fr: "Juillet — Septembre 2026", en: "July — September 2026" },
      role: { fr: "Développeur Full Stack", en: "Full-Stack Developer" },
      type: { fr: "Stage", en: "Internship" },
      summary: {
        fr: "Développement d’une application de gestion logistique et de tableaux de bord pour le suivi des livreurs, des tournées, des documents et des réclamations.",
        en: "Developed a logistics management application and dashboards to track couriers, routes, documents, and claims.",
      },
      contributions: {
        fr: [
          "Développement d’une application de gestion logistique avec WeWeb, Supabase et JavaScript.",
          "Création de tableaux de bord pour suivre les livreurs, les tournées, les documents et les réclamations.",
          "Optimisation de la base PostgreSQL/Supabase et mise en place de RLS, de l’authentification et d’Edge Functions.",
        ],
        en: [
          "Developed a logistics management application with WeWeb, Supabase, and JavaScript.",
          "Created dashboards to track couriers, routes, documents, and claims.",
          "Optimised the PostgreSQL/Supabase database and worked with RLS, authentication, and Edge Functions.",
        ],
      },
      technologies: {
        fr: ["WeWeb", "Supabase", "JavaScript", "PostgreSQL", "RLS", "Authentification", "Edge Functions"],
        en: ["WeWeb", "Supabase", "JavaScript", "PostgreSQL", "RLS", "Authentication", "Edge Functions"],
      },
    },
    {
      company: "Akilee",
      period: { fr: "Mai — Novembre 2025", en: "May — November 2025" },
      role: { fr: "Développeur Backend Ruby on Rails", en: "Backend Ruby on Rails Developer" },
      type: { fr: "Stage", en: "Internship" },
      summary: {
        fr: "Conception et sécurisation d’API REST consommées par une application frontend React, tests unitaires avec RSpec et collaboration en Agile Scrum.",
        en: "Designed and secured REST APIs consumed by a React frontend, wrote unit tests with RSpec, and collaborated in an Agile Scrum team.",
      },
      contributions: {
        fr: [
          "Conception et sécurisation d’API REST consommées par une application frontend React.",
          "Analyse et optimisation des endpoints pour améliorer les temps de réponse.",
          "Tests unitaires avec RSpec, diagnostic de bugs en production et collaboration avec les équipes frontend et produit en Agile Scrum.",
        ],
        en: [
          "Designed and secured REST APIs consumed by a React frontend application.",
          "Analysed and optimised endpoints to improve response times.",
          "Wrote RSpec unit tests, diagnosed production bugs, and worked with frontend and product teams in Agile Scrum.",
        ],
      },
      technologies: {
        fr: ["Ruby on Rails", "API REST", "React", "RSpec", "Agile Scrum"],
        en: ["Ruby on Rails", "REST API", "React", "RSpec", "Agile Scrum"],
      },
    },
    {
      company: "Soelog",
      period: { fr: "Mars — Septembre 2024", en: "March — September 2024" },
      role: { fr: "Développeur Full Stack", en: "Full-Stack Developer" },
      type: { fr: "Stage", en: "Internship" },
      summary: {
        fr: "Développement de fonctionnalités full stack, optimisation SQL et cache Redis (réduction de 40 % des temps de chargement) et intégration de services tiers via API REST.",
        en: "Built full-stack features, optimised SQL and Redis caching (reducing load times by 40%), and integrated third-party services through REST APIs.",
      },
      contributions: {
        fr: [
          "Développement de fonctionnalités métier avec PHP et JavaScript/HTML5/CSS3.",
          "Optimisation SQL et mise en cache Redis, avec une réduction de 40 % du temps de chargement sur les pages critiques.",
          "Intégration de services tiers par API REST et gestion des flux de données entre modules.",
        ],
        en: [
          "Built business features with PHP and JavaScript/HTML5/CSS3.",
          "Optimised SQL and Redis caching, reducing load times by 40% on critical pages.",
          "Integrated third-party services through REST APIs and managed data flows between modules.",
        ],
      },
      technologies: {
        fr: ["PHP", "JavaScript", "HTML5", "CSS3", "SQL", "Redis", "API REST"],
        en: ["PHP", "JavaScript", "HTML5", "CSS3", "SQL", "Redis", "REST API"],
      },
    },
  ],
};
