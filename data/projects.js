export const projects = [
  {
    title: "Sogo",
    slug: "sogo",
    context: { fr: "Personnel · 2026", en: "Personal · 2026" },
    year: "2026",
    featured: true,
    status: "production",
    color: "#8E2A1C",
    tint: "#F3EDE6",
    tags: ["react", "ruby-on-rails", "ai"],
    stack: ["Rails 8", "React 19", "TypeScript", "PostgreSQL"],
    stackFull: {
      fr: {
        "Back-end": ["Rails 8", "PostgreSQL", "Redis", "Sidekiq", "Action Cable"],
        "Front-end": ["React 19", "TypeScript", "Vite", "TanStack Query", "PWA"],
        "IA & DevOps": ["Gemini", "Docker", "GitHub Actions", "Sentry"],
      },
      en: {
        "Back-end": ["Rails 8", "PostgreSQL", "Redis", "Sidekiq", "Action Cable"],
        "Front-end": ["React 19", "TypeScript", "Vite", "TanStack Query", "PWA"],
        "AI & DevOps": ["Gemini", "Docker", "GitHub Actions", "Sentry"],
      },
    },
    description: {
      fr: "Commandes et stock en temps réel pour une boucherie : une PWA simple, de la commande client à la gestion métier.",
      en: "Real-time orders and inventory for a butcher: a simple PWA from customer checkout to day-to-day operations.",
    },
    headline: {
      fr: "Sogo : j’ai remplacé les commandes WhatsApp d’une boucherie par une app temps réel",
      en: "Sogo: replacing a butcher’s WhatsApp orders with a real-time app",
    },
    summary: {
      fr: "PWA de commande et de gestion de stock pour un boucher qui vend à des restaurants et des particuliers. Pensée pour un utilisateur peu à l’aise avec le numérique : gros boutons, deux clics maximum, commande vocale.",
      en: "An ordering and inventory PWA for a butcher serving restaurants and individuals. Designed for someone less comfortable with digital tools: large buttons, two taps maximum, and voice ordering.",
    },
    problem: {
      fr: "Sacs de 5, 10 ou 20 kg, agneaux et moutons entiers sur commande : tout passait par téléphone et WhatsApp. Le stock n’était pas suivi.",
      en: "Orders for 5, 10, or 20 kg bags, lambs, and whole sheep all came in by phone or WhatsApp, with no inventory tracking.",
    },
    goal: {
      fr: "Réunir commandes, créneaux, paiements et stock dans une interface accessible, utilisable côté client comme côté boucher.",
      en: "Bring orders, time slots, payments, and inventory into one accessible interface for both customers and the butcher.",
    },
    role: {
      fr: "Conception, maquettes, API, interface et déploiement. Projet réalisé seul, de bout en bout.",
      en: "Product design, mockups, API, interface, and deployment. Built independently from end to end.",
    },
    images: [
      { src: "/projects/sogo/boucher-aujourdhui.png", label: { fr: "Tableau de bord du boucher — vue Aujourd’hui", en: "Butcher dashboard — Today view" } },
      { src: "/projects/sogo/boucher-produits.png", label: { fr: "Catalogue des produits et prix", en: "Product catalogue and pricing" } },
      { src: "/projects/sogo/assistant-vocal.png", label: { fr: "Assistant vocal Parler à Sogo", en: "Talk to Sogo voice assistant" } },
      { src: "/projects/sogo/client-commandes.png", label: { fr: "Suivi des commandes côté client", en: "Customer order tracking" } },
      { src: "/projects/sogo/client-chat.png", label: { fr: "Conversation entre le client et le boucher", en: "Customer and butcher chat" } },
    ],
    metrics: [
      { value: "370+", label: { fr: "tests (RSpec, Vitest, Playwright)", en: "tests (RSpec, Vitest, Playwright)" } },
      { value: "2", label: { fr: "espaces : client et boucher", en: "spaces: customer and butcher" } },
      { value: "Temps réel", label: { fr: "statuts via Action Cable", en: "status updates via Action Cable" } },
      { value: "0 €", label: { fr: "d’hébergement", en: "hosting" } },
    ],
    deliverables: [
      { title: { fr: "Commandes temps réel", en: "Real-time orders" }, description: { fr: "Panier, créneaux et statuts pilotés par une machine à états AASM.", en: "Cart, time slots, and order status managed by an AASM state machine." } },
      { title: { fr: "Assistant vocal IA", en: "AI voice assistant" }, description: { fr: "Gemini interprète « Ajoute dix sacs de côtes de 10 kg » ; le boucher confirme.", en: "Gemini interprets “Add ten 10 kg rib bags”; the butcher confirms the order." } },
      { title: { fr: "Stock et alertes", en: "Inventory and alerts" }, description: { fr: "Arrivages, inventaire, seuils d’alerte et tâches Sidekiq.", en: "Deliveries, inventory, low-stock alerts, and Sidekiq jobs." } },
      { title: { fr: "Factures et sécurité", en: "Invoices and security" }, description: { fr: "PDF avec Prawn, JWT, OAuth Google, Pundit et limites de requêtes.", en: "PDFs with Prawn, JWT, Google OAuth, Pundit, and rate limits." } },
    ],
    challenges: [
      { title: { fr: "Messages en double dans le chat", en: "Duplicate chat messages" }, description: { fr: "Des abonnements WebSocket concurrents en mode strict React causaient des doublons. J’ai partagé l’abonnement et différé le désabonnement.", en: "Concurrent WebSocket subscriptions in React strict mode caused duplicates. I shared the subscription and deferred unsubscription." } },
      { title: { fr: "Une IA fiable à coût zéro", en: "Reliable AI at no cost" }, description: { fr: "Des modèles Gemini de secours prennent le relais en cas de réponses 404, 429 ou 503.", en: "Fallback Gemini models take over when the API returns 404, 429, or 503 responses." } },
      { title: { fr: "Une production gratuite mais robuste", en: "Robust free hosting" }, description: { fr: "Réveil du serveur, sauvegardes chiffrées nocturnes et limites de requêtes protègent le service.", en: "Server wake-ups, encrypted nightly backups, and rate limits help protect the service." } },
    ],
    details: {
      need: { fr: "Remplacer les commandes dispersées par téléphone et WhatsApp par un parcours de commande traçable et un stock à jour.", en: "Replace scattered phone and WhatsApp orders with a trackable checkout flow and up-to-date inventory." },
      contribution: { fr: "Conception, maquettes, API, interface et déploiement, seul.", en: "Product design, mockups, API, interface, and deployment, independently." },
      features: { fr: ["Commandes temps réel, panier et créneaux.", "Assistant vocal Gemini avec confirmation par le boucher.", "Gestion du stock, des arrivages et des alertes.", "Factures PDF et authentification sécurisée."], en: ["Real-time orders, cart, and time slots.", "Gemini voice assistant with butcher confirmation.", "Inventory, deliveries, and alerts management.", "PDF invoices and secure authentication."] },
    },
    github: "https://github.com/silamakanK/sogo",
    demo: "https://sogo-gules.vercel.app",
    demoLabel: { fr: "Voir la démo", en: "View demo" },
    wakeNote: { fr: "Le serveur gratuit peut mettre une minute à se réveiller.", en: "The free server may take a minute to wake up." },
  },
  {
    title: "NutriSmart",
    slug: "nutrismart",
    context: { fr: "Pédagogique · en binôme", en: "Academic · pair project" },
    color: "#B45309",
    tint: "#FBF0E2",
    tags: ["react", "ai"],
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
    context: { fr: "Scolaire · EEMI · 2026", en: "Academic · EEMI · 2026" },
    color: "#B42318",
    tint: "#F7E9E7",
    tags: ["php-symfony", "ai"],
    context: { fr: "Projet scolaire · EEMI", en: "School project · EEMI" },
    stack: ["Symfony 7", "PHP 8.3", "Doctrine", "PostgreSQL", "Google Gemini", "Docker", "GitHub Actions", "AWS EC2"],
    devops: ["Docker"],
    description: {
      fr: "Plateforme de streaming de films, séries et animés avec recommandations personnalisées et assistant IA.",
      en: "Streaming platform for films, series, and anime, with personalised recommendations and an AI assistant.",
    },
    details: {
      need: {
        fr: "Proposer une expérience de streaming personnalisée grâce à l’historique de visionnage et à un assistant IA.",
        en: "Provide a personalised streaming experience through viewing history and an AI assistant.",
      },
      status: {
        fr: "Plateforme de streaming développée à l’EEMI et déployée sur AWS EC2 avec intégration et déploiement continus.",
        en: "Streaming platform developed at EEMI and deployed on AWS EC2 with continuous integration and deployment.",
      },
      features: {
        fr: [
          "Inscription, connexion, déconnexion et réinitialisation de mot de passe.",
          "Recommandations personnalisées selon l’historique de visionnage.",
          "Assistant IA connecté à l’API Google Gemini.",
          "Connexion Google OAuth 2.0 et back-office d’administration.",
          "Plus de 100 tests PHPUnit et déploiement automatisé sur AWS EC2 via CI/CD.",
        ],
        en: [
          "Sign-up, sign-in, sign-out, and password reset.",
          "Personalised recommendations based on viewing history.",
          "AI assistant connected to the Google Gemini API.",
          "Google OAuth 2.0 sign-in and administration back office.",
          "More than 100 PHPUnit tests and automated deployment to AWS EC2 through CI/CD.",
        ],
      },
      contribution: {
        fr: "Développement de la plateforme, de ses recommandations et de son assistant IA, ainsi que de son pipeline de déploiement.",
        en: "Developed the platform, its recommendations and AI assistant, and its deployment pipeline.",
      },
      architecture: {
        fr: [
          "Symfony 7 et PHP 8.3 avec Doctrine et PostgreSQL.",
          "Google Gemini alimente l’assistant IA; Google OAuth 2.0 gère la connexion.",
          "Docker, GitHub Actions et AWS EC2 pour la conteneurisation et le déploiement.",
        ],
        en: [
          "Symfony 7 and PHP 8.3 with Doctrine and PostgreSQL.",
          "Google Gemini powers the AI assistant; Google OAuth 2.0 handles sign-in.",
          "Docker, GitHub Actions, and AWS EC2 provide containerisation and deployment.",
        ],
      },
      testing: {
        fr: "Plus de 100 tests automatisés PHPUnit couvrent la plateforme.",
        en: "More than 100 automated PHPUnit tests cover the platform.",
      },
      deployment: {
        fr: "CI/CD GitHub Actions avec déploiement automatisé sur AWS EC2.",
        en: "GitHub Actions CI/CD with automated deployment to AWS EC2.",
      },
    },
    image: "/projects/streemi/screenshot.png",
    imageAlt: {
      fr: "Capture de l’accueil de Streemi, plateforme de streaming de films, séries et animés.",
      en: "Screenshot of the Streemi home page, a streaming platform for films, series, and anime.",
    },
    imageCaption: {
      fr: "Aperçu de l’interface Streemi fourni par Silamakan.",
      en: "Preview of the Streemi interface provided by Silamakan.",
    },
    images: [
      {
        src: "/projects/streemi/decouverte-assistant.png",
        label: {
          fr: "Catalogue Streemi avec l’assistant IA ouvert",
          en: "Streemi catalogue with the AI assistant open",
        },
      },
      {
        src: "/projects/streemi/administration-catalogue.png",
        label: {
          fr: "Back-office d’administration du catalogue de films et séries",
          en: "Film and series catalogue administration back office",
        },
      },
    ],
    github: "https://github.com/silamakanK/streemi",
    demo: "https://15-224-8-36.sslip.io",
    demoLabel: { fr: "Voir le site", en: "View site" },
  },
  {
    title: "Bereta",
    slug: "bereta",
    context: { fr: "Personnel · 2026", en: "Personal · 2026" },
    color: "#166534",
    tint: "#E8F2EA",
    tags: ["java-angular"],
    context: { fr: "Application de gestion associative", en: "Association management application" },
    stack: ["Angular 21", "Java 21", "Spring Boot 3.5", "PostgreSQL", "Flyway", "Gradle", "GitHub Actions"],
    description: {
      fr: "Application web de gestion des cotisations d’associations : caisses principales et locales, campagnes, membres et paiements.",
      en: "Web application for managing association contributions: main and local funds, campaigns, members, and payments.",
    },
    details: {
      need: {
        fr: "Centraliser la gestion des associations, des caisses, des campagnes de cotisation et des paiements.",
        en: "Bring association, fund, contribution campaign, and payment management into one place.",
      },
      status: {
        fr: "Application déployée, avec interface Angular et API Spring Boot connectée à PostgreSQL.",
        en: "Deployed application with an Angular interface and a Spring Boot API connected to PostgreSQL.",
      },
      features: {
        fr: [
          "Gestion de plusieurs associations et de leurs caisses principales et locales.",
          "Suivi des membres, campagnes de cotisation et paiements.",
          "Tableau de bord de synthèse des cotisations reçues, restantes et enregistrées.",
          "Contrôle des accès selon le rôle et l’association active.",
        ],
        en: [
          "Manage multiple associations and their main and local funds.",
          "Track members, contribution campaigns, and payments.",
          "Dashboard summarising received, outstanding, and recorded contributions.",
          "Access control based on role and active association.",
        ],
      },
      architecture: {
        fr: [
          "Application frontend Angular 21.",
          "API backend Java 21 avec Spring Boot 3.5 et Gradle.",
          "PostgreSQL avec migrations de schéma Flyway.",
        ],
        en: [
          "Angular 21 frontend application.",
          "Java 21 backend API with Spring Boot 3.5 and Gradle.",
          "PostgreSQL with Flyway schema migrations.",
        ],
      },
      testing: {
        fr: "Le dépôt fournit des tests backend via Gradle et des tests frontend Angular avec couverture, ainsi qu’un workflow CI GitHub Actions.",
        en: "The repository provides Gradle backend tests and Angular frontend tests with coverage, plus a GitHub Actions CI workflow.",
      },
      deployment: {
        fr: "Démo en ligne déployée sur Vercel.",
        en: "Live demo deployed on Vercel.",
      },
    },
    image: "/projects/bereta/screenshot.png",
    imageAlt: {
      fr: "Capture du tableau de bord Bereta avec suivi des caisses, cotisations, campagnes et membres.",
      en: "Screenshot of the Bereta dashboard showing funds, contributions, campaigns, and members.",
    },
    imageCaption: {
      fr: "Aperçu du tableau de bord Bereta fourni par Silamakan.",
      en: "Preview of the Bereta dashboard provided by Silamakan.",
    },
    github: "https://github.com/silamakanK/bereta",
    demo: "https://bereta-frontend.vercel.app/",
    demoLabel: { fr: "Voir la démo", en: "View demo" },
  },
  {
    title: "Mobili",
    slug: "mobili",
    context: { fr: "Soutenance · EEMI", en: "Capstone · EEMI" },
    color: "#1D4ED8",
    tint: "#E8EEFB",
    tags: ["react", "node.js"],
    context: { fr: "Projet de soutenance", en: "Capstone project" },
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Neon", "Prisma", "Docker", "GitHub Actions", "SonarCloud", "Sentry"],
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
        fr: "Application de réservation avec parcours voyageur, agent et administrateur.",
        en: "Booking application with traveller, agent, and administrator flows.",
      },
      features: {
        fr: ["Parcours voyageur, agent et administrateur.", "Recherche de trajet et réservation de siège.", "Tests Jest / Supertest, analyse SonarCloud et suivi Sentry."],
        en: ["Traveller, agent, and administrator flows.", "Trip search and seat booking.", "Jest / Supertest tests, SonarCloud analysis, and Sentry monitoring."],
      },
      architecture: {
        fr: ["Interface React.", "API REST Node.js et Express.", "PostgreSQL via Prisma, avec Docker."],
        en: ["React interface.", "Node.js and Express REST API.", "PostgreSQL through Prisma, with Docker."],
      },
      testing: {
        fr: "GitHub Actions lance les tests automatisés et l’analyse SonarCloud; Sentry est utilisé pour le suivi.",
        en: "GitHub Actions runs automated tests and SonarCloud analysis; Sentry is used for monitoring.",
      },
      deployment: {
        fr: "Déploiement documenté sur Render et Vercel.",
        en: "Deployment documented on Render and Vercel.",
      },
    },
    github: "https://github.com/silamakanK/mobili",
    demo: "https://mobili-seven.vercel.app/",
  },
  {
    title: "PayApp",
    slug: "payapp",
    color: "#6D28D9",
    tint: "#F0EAFB",
    tags: ["node.js"],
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
    color: "#0F766E",
    tint: "#E4F3F1",
    tags: ["php-symfony", "ai"],
    stack: ["Symfony", "AI", "PostgreSQL"],
    description: {
      fr: "Application qui détecte automatiquement les vêtements d'un utilisateur pour générer des recommandations de tenues personnalisées et durables, propulsées par l'IA.",
      en: "Application that automatically detects a user's garments to generate personalised, sustainable outfit recommendations powered by AI.",
    },
    github: "https://github.com/silamakanK/shapeofyou",
  },
];

const featuredOrder = ["sogo", "streemi", "bereta", "mobili", "nutrismart"];
projects.sort((a, b) => {
  const aOrder = featuredOrder.indexOf(a.slug);
  const bOrder = featuredOrder.indexOf(b.slug);
  return (aOrder < 0 ? featuredOrder.length : aOrder) - (bOrder < 0 ? featuredOrder.length : bOrder);
});

projects.forEach((project) => {
  project.ogImage = `/projects/og/${project.slug}.svg`;
  project.featured ??= false;
  project.status ??= null;
  project.year ??= "[À COMPLÉTER]";
  project.duration ??= { fr: "[À COMPLÉTER]", en: "[TO COMPLETE]" };
  project.context ??= { fr: "[À COMPLÉTER]", en: "[TO COMPLETE]" };
  project.summary ??= project.description;
  project.role ??= { fr: "[À COMPLÉTER]", en: "[TO COMPLETE]" };
  project.problem ??= project.details?.need ?? { fr: "[À COMPLÉTER]", en: "[TO COMPLETE]" };
  project.goal ??= { fr: "[À COMPLÉTER]", en: "[TO COMPLETE]" };
  project.deliverables ??= project.details?.features
    ? project.details.features.fr.map((feature, index) => ({ title: { fr: feature, en: project.details.features.en[index] }, description: { fr: "", en: "" } }))
    : [{ title: { fr: "[À COMPLÉTER]", en: "[TO COMPLETE]" }, description: { fr: "[À COMPLÉTER]", en: "[TO COMPLETE]" } }];
  project.challenges ??= [{ title: { fr: "[À COMPLÉTER]", en: "[TO COMPLETE]" }, description: { fr: "[À COMPLÉTER]", en: "[TO COMPLETE]" } }];
  project.metrics ??= [];
  project.stackFull ??= { fr: { Technologies: project.stack }, en: { Technologies: project.stack } };
  project.images ??= project.image
    ? [{ src: project.image, label: { fr: `Capture d’écran de ${project.title}`, en: `${project.title} screenshot` } }]
    : [];
  project.demoUrl = project.demo || "";
  project.codeUrl = project.github || "";
});
