import { profile } from "@/data/profile";

export const translations = {
  fr: {
    nav: {
      links: {
        home: "Accueil",
        about: "À propos",
        projects: "Projets",
        contact: "Contact",
      },
      brand: "Silamakan KAMISSOKO",
      skipToContent: "Aller au contenu principal",
      menu: {
        open: "Ouvrir la navigation",
        close: "Fermer la navigation",
      },
    },
    metadata: {
      home: {
        title: "Silamakan Kamissoko — Développeur Full Stack React, Ruby on Rails, Node.js",
        description: "Développeur Full Stack (Bac+5 EEMI Paris), 3 ans d'expérience. Ouvert aux opportunités CDI, CDD ou mission à Paris / Île-de-France.",
      },
      about: {
        title: "À propos — Développeur Full Stack | Silamakan KAMISSOKO",
        description: "Parcours professionnel, formations et langues de Silamakan KAMISSOKO, Développeur Full Stack React, Node.js et Ruby on Rails.",
      },
      projects: {
        title: "Projets web — Développeur Full Stack | Silamakan KAMISSOKO",
        description: "Découvrez les projets web de Silamakan KAMISSOKO, Développeur Full Stack : applications, API, bases de données, tests et déploiement.",
      },
      contact: {
        title: "Contact — Développeur Full Stack | Silamakan KAMISSOKO",
        description: "Contacter Silamakan KAMISSOKO, Développeur Full Stack React, Node.js et Ruby on Rails, disponible immédiatement pour un CDI à Paris.",
      },
      notFound: {
        title: "Page introuvable — Développeur Full Stack | Silamakan KAMISSOKO",
        description: "Cette page n’existe pas. Retrouvez les projets et le parcours de Silamakan KAMISSOKO, Développeur Full Stack.",
        heading: "Page introuvable",
        backHome: "Retour à l’accueil",
      },
      projectDetailSuffix: "Projet Full Stack | Silamakan KAMISSOKO",
    },
    hero: {
      badge: "Ouvert aux opportunités · CDI, CDD, mission · Paris / IDF",
      role: "Développeur Full Stack",
      name: profile.name,
      headlineStart: "Je construis des applications web complètes,",
      headlineAccent: "de l’API à la production.",
      description: "React · Ruby on Rails · Node.js, 3 ans d’expérience et Bac+5 EEMI Paris. J’ai livré seul Sogo, une app de commande en production avec 370+ tests.",
      ctaProjects: "Voir mes projets",
      ctaContact: "Me contacter",
      portraitRole: "En production",
      portraitDegree: "Sogo · Rails 8 + React 19",
      stats: [["3 ans", "d’expérience"], ["4", "entreprises"], ["370+", "tests sur Sogo"], ["−40 %", "chargement (Soelog)" ]],
      trust: "Ils m’ont fait confiance",
      projectsHeading: "Ce que j’ai construit",
      allProjects: "Tous les projets (7)",
      journeyHeading: "3 ans en entreprise",
      journeyLink: "Parcours complet et formation",
      contactHeading: "Vous recrutez un développeur full stack ?",
      contactText: "CDI, CDD ou mission : je suis disponible immédiatement, à Paris et en Île-de-France. Je réponds sous 24 h.",
      readCase: "Lire l’étude de cas",
      featured: "Projet phare",
      production: "En production",
      primaryProjectDescription: "Les commandes arrivaient par téléphone et WhatsApp, sans suivi de stock. J’ai conçu et livré seul une PWA pour les clients et le boucher : commandes en temps réel, assistant vocal IA, factures PDF.",
      projectMetrics: ["370+ tests auto.", "2 espaces métier", "1 dev, de A à Z"],
      footerCredit: "Conçu et codé par moi · Next.js · Vercel",
    },
    home: {
      skills: {
        title: "Compétences principales",
        description:
          "Compétences mobilisées dans des projets et expériences professionnelles, des API aux interfaces et au déploiement.",
      },
      experiences: {
        title: "Expériences professionnelles",
        intro:
          "Plusieurs expériences en entreprise en développement web, full stack et backend, avec leurs dates et technologies.",
        technologiesLabel: "Technologies",
        cta: "Voir tout mon parcours",
      },
      projects: {
        title: "Projets en vedette",
        description: "Applications en production, projets personnels et projets EEMI.",
        cta: "Voir tous les projets",
      },
      contact: {
        title: "Un projet ou une opportunité ?",
        description:
          "Ouvert aux opportunités de CDI, CDD ou mission, disponible immédiatement à Paris / Île-de-France.",
        cta: "Échanger avec moi",
      },
    },
    skills: {
      categories: {
        frontend: "Frontend",
        backend: "Backend & API",
        databases: "Données",
        quality: "Tests & Qualité",
        devops: "Déploiement & outils projet",
        ai: "IA & intégrations",
      },
      additionalTitle: "Autres",
      additionalDescription: "",
    },
    projectCard: {
      source: "Code source",
      viewProject: "Voir le projet",
      viewSite: "Voir le site",
    },
    projectDetail: {
      back: "Retour aux projets",
      context: "Contexte",
      need: "Besoin traité",
      status: "Contexte et état documenté",
      features: "Fonctionnalités documentées",
      contribution: "Contribution personnelle",
      architecture: "Architecture simplifiée",
      technologies: "Technologies",
      testing: "Tests et automatisation",
      deployment: "Déploiement et suivi",
      screenshots: "Captures disponibles",
      screenshotCaption: "Capture issue du dépôt du projet.",
      noScreenshot: "Aucune capture authentique de l’interface n’a été trouvée dans les sources consultées.",
      source: "Code source",
      demo: "Démo en ligne",
      noDemo: "Aucune démonstration publique n’est documentée pour ce projet.",
      allProjects: "Tous les projets",
      home: "Accueil",
      previous: "Projet précédent",
      next: "Projet suivant",
      problem: "Le problème",
      goal: "L’objectif",
      delivered: "Ce que j’ai livré",
      challenges: "Défis techniques",
      roleLabel: "Rôle",
      stackCategories: "Stack technique",
      wakeNote: "Le serveur gratuit peut mettre une minute à se réveiller.",
      details: "Détails",
    },
    projectsPage: {
      title: "Projets",
      eyebrow: "PROJETS · 7 RÉALISATIONS",
      headline: "Tout ce que j’ai construit",
      description: "Applications en production, projets personnels et projets EEMI. Filtrez par technologie pour voir ceux qui correspondent à votre poste.",
      filters: ["Tous", "React", "Ruby on Rails", "Node.js", "Java / Angular", "PHP / Symfony", "IA"],
      empty: "Aucun projet pour ce filtre.",
    },
    about: {
      title: "À propos",
      experience: {
        title: "Parcours professionnel",
        technologies: "Stack",
        contributions: "Contributions",
      },
      paragraphs: [
        "Je suis Silamakan KAMISSOKO, développeur Full Stack diplômé d’un Bac+5 à l’EEMI Paris. Je conçois des applications web utiles et fiables, des API aux bases de données et aux interfaces utilisateur.",
        "J’ai acquis de l’expérience chez Wave Transport, Akilee, Soelog et HeberSenegal. Mes projets m’ont aussi permis de travailler sur les tests automatisés, le CI/CD et le suivi d’applications déployées. Je suis ouvert aux opportunités de CDI, CDD ou mission.",
      ],
      contactCard: {
        title: "Coordonnées",
        emailLabel: "Email",
        phoneLabel: "Téléphone",
        locationLabel: "Localisation",
        availabilityLabel: "Disponibilité",
      },
      education: {
        title: "Formations",
        description:
          "Formation et diplômes indiqués dans mon CV.",
        items: [
          {
            title: "Mastère Lead Développeur Full Stack (Bac+5 – Titre RNCP Niveau 7)",
            school: "EEMI Paris",
            period: "2024 — 2026",
            bullets: ["Formation diplômante en développement Full Stack."],
          },
          {
            title: "Licence en Développement d’Applications Réparties",
            school: "ESMT Dakar",
            period: "2019 — 2022",
            bullets: [],
          },
        ],
      },
      languages: {
        title: "Langues",
        items: [
          { name: "Français", level: "Langue maternelle" },
          { name: "Anglais", level: "B2 (professionnel)" },
          { name: "Bambara", level: "Courant" },
          { name: "Soninké", level: "Courant" },
        ],
      },
      values: {
        title: "Exemples de collaboration",
        items: [
          {
            title: "Tests et qualité",
            description:
              "Chez Akilee, développement de tests unitaires avec RSpec et diagnostic de bugs en production.",
          },
          {
            title: "Compréhension des besoins logistiques",
            description:
              "Chez Wave Transport, création de tableaux de bord et de fonctionnalités métier pour le suivi logistique.",
          },
          {
            title: "Collaboration frontend et produit",
            description:
              "Chez Akilee, collaboration avec les équipes frontend et produit pour fiabiliser les échanges de données.",
          },
        ],
      },
      cv: {
        title: "Mon CV",
        description:
          "Retrouvez le détail de mon parcours, de mes projets et de mes compétences dans mon CV complet au format PDF.",
        cta: "Télécharger le CV",
        note: "Fichier PDF · Cliquez pour ouvrir ou télécharger.",
      },
    },
    contact: {
      title: "Contactez-moi",
      intro:
        "Développeur Full Stack React, Node.js et Ruby on Rails, diplômé de l’EEMI Paris, ouvert aux opportunités de CDI, CDD ou mission à Paris / Île-de-France.",
      form: {
        nameLabel: "Nom",
        namePlaceholder: "Votre nom",
        emailLabel: "Email",
        emailPlaceholder: "vous@entreprise.com",
        messageLabel: "Message",
        messagePlaceholder:
          "Décrivez votre projet ou vos besoins techniques ici.",
        submit: "Envoyer",
        sending: "Envoi en cours...",
        feedback: "Merci ! Votre message a bien été envoyé.",
        error: "Une erreur est survenue. Réessayez ou écrivez-moi directement par email.",
      },
      asideTitle: "Coordonnées directes",
      asideDescription:
        "Pour une opportunité Full Stack ou une question sur mes projets, contactez-moi par le canal qui vous convient.",
      socials: {
        email: "Envoyer un e-mail",
        phone: "Téléphone",
        location: "Localisation",
        whatsapp: "Écrire sur WhatsApp",
        github: "GitHub",
        linkedin: "LinkedIn",
      },
      email: {
        subject: "Nouvelle prise de contact",
        greeting: "Bonjour Silamakan,",
        senderLabel: "Expéditeur",
        emailLabel: "Email",
      },
    },
    toggles: {
      theme: {
        light: "Mode clair",
        dark: "Mode sombre",
      },
      locale: {
        label: "Langue",
        fr: "Français",
        en: "English",
      },
    },
  },
  en: {
    nav: {
      links: {
        home: "Home",
        about: "About",
        projects: "Projects",
        contact: "Contact",
      },
      brand: "Silamakan KAMISSOKO",
      skipToContent: "Skip to main content",
      menu: {
        open: "Open navigation",
        close: "Close navigation",
      },
    },
    metadata: {
      home: {
        title: "Silamakan Kamissoko — Full-Stack Developer React, Ruby on Rails, Node.js",
        description: "Full-Stack Developer (Bac+5 EEMI Paris), 3 years of experience. Open to permanent, contract, or freelance opportunities in Paris / Île-de-France.",
      },
      about: {
        title: "About — Full-Stack Developer | Silamakan KAMISSOKO",
        description: "Professional experience, education, and languages of Silamakan KAMISSOKO, a React, Node.js, and Ruby on Rails Full-Stack Developer.",
      },
      projects: {
        title: "Web Projects — Full-Stack Developer | Silamakan KAMISSOKO",
        description: "Explore web projects by Silamakan KAMISSOKO, Full-Stack Developer: applications, APIs, databases, testing, and deployment.",
      },
      contact: {
        title: "Contact — Full-Stack Developer | Silamakan KAMISSOKO",
        description: "Contact Silamakan KAMISSOKO, a React, Node.js, and Ruby on Rails Full-Stack Developer open to opportunities in Paris.",
      },
      notFound: {
        title: "Page Not Found — Full-Stack Developer | Silamakan KAMISSOKO",
        description: "This page does not exist. Explore the projects and experience of Silamakan KAMISSOKO, Full-Stack Developer.",
        heading: "Page not found",
        backHome: "Back to home",
      },
      projectDetailSuffix: "Full-Stack Project | Silamakan KAMISSOKO",
    },
    hero: {
      badge: "Open to opportunities · Permanent, contract, freelance · Paris / Île-de-France",
      role: "Full-Stack Developer",
      name: profile.name,
      headlineStart: "I build complete web applications,",
      headlineAccent: "from API to production.",
      description: "React · Ruby on Rails · Node.js, 3 years of experience and a Bac+5 degree from EEMI Paris. I independently shipped Sogo, an ordering app in production with 370+ tests.",
      ctaProjects: "View my projects",
      ctaContact: "Get in touch",
      portraitRole: "In production",
      portraitDegree: "Sogo · Rails 8 + React 19",
      stats: [["3 years", "of experience"], ["4", "companies"], ["370+", "Sogo tests"], ["−40%", "load time (Soelog)" ]],
      trust: "Trusted by",
      projectsHeading: "What I’ve built",
      allProjects: "All projects (7)",
      journeyHeading: "3 years in industry",
      journeyLink: "Full experience and education",
      contactHeading: "Are you hiring a full-stack developer?",
      contactText: "Permanent, contract, or freelance: I’m available immediately in Paris and Île-de-France. I reply within 24 hours.",
      readCase: "Read the case study",
      featured: "Featured project",
      production: "In production",
      primaryProjectDescription: "Orders came in by phone and WhatsApp, with no inventory tracking. I designed and shipped a PWA for customers and the butcher: real-time orders, AI voice assistant, and PDF invoices.",
      projectMetrics: ["370+ automated tests", "2 business spaces", "1 developer, end to end"],
      footerCredit: "Designed and built by me · Next.js · Vercel",
    },
    home: {
      skills: {
        title: "Core Skills",
        description:
          "Skills applied across professional experience and projects, from APIs and interfaces to cloud deployment.",
      },
      experiences: {
        title: "Professional Experience",
        intro:
          "Several professional experiences in web, full-stack, and backend development, with dates and technologies.",
        technologiesLabel: "Technologies",
        cta: "Explore my journey",
      },
      projects: {
        title: "Featured Projects",
        description: "Production applications, personal work, and EEMI projects.",
        cta: "See all projects",
      },
      contact: {
        title: "A project or opportunity?",
        description:
          "I’m open to permanent, contract, or freelance opportunities and available immediately in Paris / Île-de-France.",
        cta: "Contact me",
      },
    },
    skills: {
      categories: {
        frontend: "Frontend",
        backend: "Backend & API",
        databases: "Data",
        quality: "Testing & Quality",
        devops: "Deployment & project tools",
        ai: "AI & integrations",
      },
      additionalTitle: "Other",
      additionalDescription: "",
    },
    projectCard: {
      source: "Source code",
      viewProject: "View project",
      viewSite: "View site",
    },
    projectDetail: {
      back: "Back to projects",
      context: "Context",
      need: "Need addressed",
      status: "Documented context and status",
      features: "Documented features",
      contribution: "Individual contribution",
      architecture: "Simplified architecture",
      technologies: "Technologies",
      testing: "Testing and automation",
      deployment: "Deployment and monitoring",
      screenshots: "Available screenshots",
      screenshotCaption: "Screenshot from the project repository.",
      noScreenshot: "No authentic interface screenshot was found in the sources inspected.",
      source: "Source code",
      demo: "Live demo",
      noDemo: "No public demo is documented for this project.",
      allProjects: "All projects",
      home: "Home",
      previous: "Previous project",
      next: "Next project",
      problem: "The problem",
      goal: "The goal",
      delivered: "What I delivered",
      challenges: "Technical challenges",
      roleLabel: "Role",
      stackCategories: "Technology stack",
      wakeNote: "The free server may take a minute to wake up.",
      details: "Details",
    },
    projectsPage: {
      title: "Projects",
      eyebrow: "PROJECTS · 7 BUILDS",
      headline: "Everything I’ve built",
      description: "Production applications, personal work, and EEMI projects. Filter by technology to find work relevant to your role.",
      filters: ["All", "React", "Ruby on Rails", "Node.js", "Java / Angular", "PHP / Symfony", "AI"],
      empty: "No projects for this filter.",
    },
    about: {
      title: "About",
      experience: {
        title: "Professional Experience",
        technologies: "Stack",
        contributions: "Contributions",
      },
      paragraphs: [
        "I’m Silamakan KAMISSOKO, a Full-Stack Developer with a Bac+5 degree from EEMI Paris. I build useful, reliable web applications across APIs, databases, and user interfaces.",
        "I have gained experience at Wave Transport, Akilee, Soelog, and HeberSenegal. My projects have also given me experience with automated testing, CI/CD, and monitoring deployed applications. I’m open to permanent, contract, and freelance opportunities.",
      ],
      contactCard: {
        title: "Contact details",
        emailLabel: "Email",
        phoneLabel: "Phone",
        locationLabel: "Location",
        availabilityLabel: "Availability",
      },
      education: {
        title: "Education",
        description:
          "Education and qualifications listed in my CV.",
        items: [
          {
            title: "Lead Full-Stack Developer Master’s Degree (RNCP Level 7)",
            school: "EEMI Paris",
            period: "2024 — 2026",
            bullets: ["Degree programme in Full-Stack Development."],
          },
          {
            title: "Bachelor’s Degree in Distributed Application Development",
            school: "ESMT Dakar",
            period: "2019 — 2022",
            bullets: [],
          },
        ],
      },
      languages: {
        title: "Languages",
        items: [
          { name: "French", level: "Native" },
          { name: "English", level: "B2 (professional)" },
          { name: "Bambara", level: "Fluent" },
          { name: "Soninké", level: "Fluent" },
        ],
      },
      values: {
        title: "Examples of Collaboration",
        items: [
          {
            title: "Testing and quality",
            description:
              "At Akilee, wrote unit tests with RSpec and diagnosed production bugs.",
          },
          {
            title: "Understanding logistics needs",
            description:
              "At Wave Transport, created dashboards and business features for logistics tracking.",
          },
          {
            title: "Frontend and product collaboration",
            description:
              "At Akilee, worked with frontend and product teams to make data exchanges more reliable.",
          },
        ],
      },
      cv: {
        title: "Resume",
        description:
          "Download my complete resume to learn more about my background, projects, and technical skills.",
        cta: "Download the resume",
        note: "PDF file · Click to open or download.",
      },
    },
    contact: {
      title: "Get in Touch",
      intro:
        "I’m an EEMI Paris graduate, focused on React, Node.js, and Ruby on Rails. I’m open to permanent, contract, and freelance opportunities in Paris / Île-de-France.",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email",
        emailPlaceholder: "you@company.com",
        messageLabel: "Message",
        messagePlaceholder: "Describe your project or technical needs here.",
        submit: "Send message",
        sending: "Sending...",
        feedback: "Thank you! Your message has been sent successfully.",
        error: "Something went wrong. Please try again or contact me directly by email.",
      },
      asideTitle: "Quick contact",
      asideDescription:
        "For a Full-Stack opportunity or a question about my projects, contact me through whichever channel suits you.",
      socials: {
        email: "Email",
        phone: "Phone",
        location: "Location",
        whatsapp: "Message me on WhatsApp",
        github: "GitHub",
        linkedin: "LinkedIn",
      },
      email: {
        subject: "New contact request",
        greeting: "Hello Silamakan,",
        senderLabel: "Sender",
        emailLabel: "Email",
      },
    },
    toggles: {
      theme: {
        light: "Light mode",
        dark: "Dark mode",
      },
      locale: {
        label: "Language",
        fr: "French",
        en: "English",
      },
    },
  },
};
