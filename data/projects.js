export const projects = [
  {
    title: "Mobili",
    slug: "mobili",
    context: { fr: "Projet de soutenance", en: "Capstone project" },
    stack: ["Node.js", "Express", "PostgreSQL", "Neon", "Prisma", "Docker", "GitHub Actions"],
    devops: ["Docker", "GitHub Actions"],
    description: {
      fr: "Application web de réservation de billets de transport, réalisée comme projet de soutenance.",
      en: "Web application for booking transport tickets, developed as a capstone project.",
    },
    details: {
      need: {
        fr: "Permettre aux voyageurs de rechercher un trajet et de réserver un billet, avec des outils dédiés aux agents et aux administrateurs.",
        en: "Let travellers find a trip and book a ticket, with dedicated tools for agents and administrators.",
      },
      status: {
        fr: "Le CV et les diagrammes UML du dépôt décrivent les parcours de réservation, paiement et billet électronique. Le dépôt contient aussi un flux de validation d’embarquement par QR code.",
        en: "The CV and repository UML diagrams describe booking, payment, and e-ticket flows. The repository also contains a QR-code boarding validation flow.",
      },
      features: {
        fr: [
          "Parcours voyageur, agent et administrateur.",
          "Recherche de trajet et réservation d’un siège; les tests API couvrent notamment les réservations authentifiées et les erreurs de conflit.",
          "Paiement, génération de billet électronique et contrôle d’embarquement par QR code documentés dans les diagrammes UML.",
        ],
        en: [
          "Traveller, agent, and administrator flows.",
          "Trip search and seat booking; API tests cover authenticated bookings and conflict errors, among other cases.",
          "Payment, e-ticket generation, and QR-code boarding validation are documented in the UML diagrams.",
        ],
      },
      contribution: {
        fr: "Le CV et les fichiers du dépôt ne précisent pas la répartition des tâches ni les modules réalisés individuellement.",
        en: "The CV and repository files do not specify task ownership or which modules were implemented individually.",
      },
      architecture: {
        fr: [
          "Interface React avec Vite.",
          "API REST Node.js et Express.",
          "Données PostgreSQL (Neon) et accès via Prisma; environnement conteneurisé avec Docker.",
        ],
        en: [
          "React interface built with Vite.",
          "Node.js and Express REST API.",
          "PostgreSQL (Neon) data accessed through Prisma; containerised with Docker.",
        ],
      },
      testing: {
        fr: "Le CV cite Jest et Supertest. Le dépôt contient des tests API, et GitHub Actions lance les tests, le lint et la vérification du formatage; l’analyse SonarCloud est également prévue dans le workflow.",
        en: "The CV lists Jest and Supertest. The repository contains API tests, and GitHub Actions runs tests, linting, and formatting checks; the workflow also includes a SonarCloud scan.",
      },
      deployment: {
        fr: "Le workflow prévoit le déploiement du backend sur Render et indique un déploiement frontend via l’intégration Vercel. Le CV cite aussi Sentry et UptimeRobot pour le suivi. La démo publique liée répond actuellement.",
        en: "The workflow deploys the backend to Render and identifies the Vercel integration for the frontend. The CV also lists Sentry and UptimeRobot for monitoring. The linked public demo currently responds.",
      },
    },
    github: "https://github.com/silamakanK/mobili",
    demo: "https://mobili-seven.vercel.app/",
  },
  {
    title: "NutriSmart",
    slug: "nutrismart",
    context: { fr: "Projet pédagogique · réalisé en binôme", en: "Academic project · built in a pair" },
    stack: ["Next.js", "TypeScript", "Supabase", "OpenAI", "TailwindCSS", "Docker", "Vercel"],
    devops: ["Docker", "Vercel"],
    description: {
      fr: "Application qui génère des recettes personnalisées, analyse leur valeur nutritionnelle et prépare une liste de courses intelligente avec OpenAI.",
      en: "Application that generates personalised recipes, analyses their nutritional value, and creates an intelligent shopping list with OpenAI.",
    },
    details: {
      need: {
        fr: "Aider à composer des repas adaptés aux ingrédients disponibles, aux préférences alimentaires et aux objectifs nutritionnels.",
        en: "Help plan meals around available ingredients, dietary preferences, and nutrition goals.",
      },
      status: {
        fr: "Le README présente le projet comme un travail pédagogique en binôme. Le CV indique un déploiement sur Vercel; la démo liée répond actuellement.",
        en: "The README describes this as an academic pair project. The CV says it is deployed on Vercel; the linked demo currently responds.",
      },
      features: {
        fr: [
          "Création de compte, connexion et gestion d’un profil alimentaire (intolérances et objectifs).",
          "Génération de recettes à partir des ingrédients disponibles, du nombre de personnes et des contraintes alimentaires.",
          "Recherche et consultation de recettes avec ingrédients, étapes et analyse nutritionnelle.",
          "Liste de courses regroupant plusieurs recettes, avec catégories et quantités ajustées.",
        ],
        en: [
          "Account creation, sign-in, and dietary profile management (intolerances and goals).",
          "Recipe generation based on available ingredients, serving count, and dietary constraints.",
          "Recipe search and detail views with ingredients, steps, and nutrition analysis.",
          "Shopping list that combines several recipes, grouped by category with adjusted quantities.",
        ],
      },
      contribution: {
        fr: "Le README confirme un travail en binôme, sans attribuer les fonctionnalités à chaque personne. Le CV ne détaille pas davantage les contributions individuelles.",
        en: "The README confirms the work was done in a pair but does not assign features to each person. The CV does not provide further individual contributions.",
      },
      architecture: {
        fr: [
          "Next.js App Router et TypeScript pour l’application web; les Server Actions portent la logique serveur documentée.",
          "OpenAI pour la génération de recettes et de données nutritionnelles.",
          "Supabase pour l’authentification, la base de données et le stockage, avec RLS sur les tables sensibles.",
        ],
        en: [
          "Next.js App Router and TypeScript for the web application; documented server logic uses Server Actions.",
          "OpenAI for recipe generation and nutrition data.",
          "Supabase for authentication, database, and storage, with RLS on sensitive tables.",
        ],
      },
      testing: {
        fr: "Le dépôt configure Vitest et contient des tests unitaires pour des utilitaires de recettes et d’avatars. Le README documente aussi les scripts de test, lint et build; aucun workflow CI n’est référencé dans le dépôt consulté.",
        en: "The repository configures Vitest and includes unit tests for recipe and avatar utilities. Its README also documents test, lint, and build scripts; no CI workflow was found in the inspected repository.",
      },
      deployment: {
        fr: "Le CV indique Vercel comme plateforme de déploiement; le README la recommande. Docker fait partie de la stack du CV. La démo publique liée répond actuellement.",
        en: "The CV lists Vercel as the deployment platform; the README recommends it. Docker is included in the CV stack. The linked public demo currently responds.",
      },
    },
    image: "/images/projects/nutrismart.png",
    imageAlt: {
      fr: "Capture recadrée de la section des fonctionnalités NutriSmart : recettes IA, profil alimentaire, exploration et courses.",
      en: "Cropped screenshot of the NutriSmart features section: AI recipes, dietary profile, discovery, and shopping list.",
    },
    imageCaption: {
      fr: "Capture de la section « Fonctionnalités clés » issue du dépôt du projet.",
      en: "Screenshot of the “Key features” section from the project repository.",
    },
    github: "https://github.com/silamakanK/recipes_app",
    demo: "https://recipes-app-lyart-theta.vercel.app/",
  },
  {
    title: "Streemi",
    slug: "streemi",
    context: { fr: "Projet scolaire · EEMI", en: "School project · EEMI" },
    stack: ["Symfony", "PHP", "PostgreSQL", "Doctrine", "Docker"],
    devops: ["Docker"],
    description: {
      fr: "Plateforme de streaming de films et séries, développée avec Symfony et une base de données PostgreSQL.",
      en: "Film and series streaming platform built with Symfony and a PostgreSQL database.",
    },
    details: {
      need: {
        fr: "Rassembler la découverte de films et séries et les fonctions de compte, de suivi et d’organisation des médias dans une plateforme de streaming.",
        en: "Bring film and series discovery together with account, viewing-history, and media-organisation features in a streaming platform.",
      },
      status: {
        fr: "Le README décrit un projet scolaire à l’EEMI et un environnement de développement local avec PostgreSQL et Mailpit sous Docker. Aucune démo publique n’est référencée.",
        en: "The README describes an EEMI school project and a local development setup with PostgreSQL and Mailpit in Docker. No public demo is listed.",
      },
      features: {
        fr: [
          "Inscription, connexion, déconnexion et réinitialisation de mot de passe.",
          "Catalogue de films et séries, navigation par genre et recherche par titre.",
          "Commentaires avec modération, playlists et historique de visionnage.",
          "Profil utilisateur, abonnements HD/4K et interface d’administration des médias, utilisateurs, catégories et commentaires.",
        ],
        en: [
          "Sign-up, sign-in, sign-out, and password reset.",
          "Film and series catalogue, genre browsing, and title search.",
          "Moderated comments, playlists, and viewing history.",
          "User profile, HD/4K subscriptions, and an admin interface for media, users, categories, and comments.",
        ],
      },
      contribution: {
        fr: "Le CV et le README décrivent le projet et sa stack, sans préciser les tâches réalisées individuellement.",
        en: "The CV and README describe the project and its stack but do not specify individual task ownership.",
      },
      architecture: {
        fr: [
          "Application serveur Symfony 7 et PHP 8.3 avec vues Twig.",
          "Doctrine relie les entités et repositories à PostgreSQL 16.",
          "Docker Compose lance PostgreSQL et Mailpit pour le développement local; Tailwind CSS est utilisé pour le style.",
        ],
        en: [
          "Symfony 7 and PHP 8.3 server application with Twig views.",
          "Doctrine connects entities and repositories to PostgreSQL 16.",
          "Docker Compose runs PostgreSQL and Mailpit for local development; Tailwind CSS handles styling.",
        ],
      },
      testing: {
        fr: "Le dépôt inclut PHPUnit comme dépendance de développement, mais les sources consultées ne contiennent qu’un bootstrap de tests, sans cas de test repéré. Aucun workflow CI n’est référencé dans le dépôt consulté.",
        en: "The repository includes PHPUnit as a development dependency, but the inspected test sources contain only a bootstrap and no test cases were found. No CI workflow was found in the inspected repository.",
      },
      deployment: {
        fr: "Le README documente Docker Compose pour l’environnement local, les migrations Doctrine et le chargement de données de test. Il ne documente pas d’hébergement ni de déploiement public.",
        en: "The README documents Docker Compose for local development, Doctrine migrations, and loading fixture data. It does not document public hosting or deployment.",
      },
    },
    github: "https://github.com/silamakanK/streemi",
  },
  {
    title: "PayApp",
    slug: "payapp",
    stack: ["Node.js", "Express", "Vue.js", "PostgreSQL", "WebSocket"],
    description: {
      fr: "Plateforme de paiement en ligne modulaire : workflow synchrone/asynchrone, gestion marchands, émulateur PSP, remboursements partiels et tableaux de bord temps réel via WebSocket.",
      en: "Modular online payment platform with synchronous and asynchronous workflows, merchant management, PSP emulator, partial refunds, and real-time dashboards via WebSocket.",
    },
    github: "https://github.com/silamakanK/pay_app",
  },
  {
    title: "Shape of You",
    slug: "shape-of-you",
    stack: ["Symfony", "AI", "PostgreSQL"],
    description: {
      fr: "Application qui détecte automatiquement les vêtements d'un utilisateur pour générer des recommandations de tenues personnalisées et durables, propulsées par l'IA.",
      en: "Application that automatically detects a user's garments to generate personalised, sustainable outfit recommendations powered by AI.",
    },
    github: "https://github.com/silamakanK/shapeofyou",
  },
];
