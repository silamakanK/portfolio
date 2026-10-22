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
        title: "Silamakan KAMISSOKO — Développeur Full Stack | Portfolio",
        description: "Développeur Full Stack diplômé de l’EEMI Paris. Découvrez son parcours, ses stages, ses projets web et ses compétences.",
      },
      about: {
        title: "À propos — Développeur Full Stack | Silamakan KAMISSOKO",
        description: "Parcours professionnel, stages, formations et langues de Silamakan KAMISSOKO, Développeur Full Stack diplômé de l’EEMI Paris.",
      },
      projects: {
        title: "Projets web — Développeur Full Stack | Silamakan KAMISSOKO",
        description: "Découvrez les projets web de Silamakan KAMISSOKO, Développeur Full Stack : applications, API, bases de données, tests et déploiement.",
      },
      contact: {
        title: "Contact — Développeur Full Stack | Silamakan KAMISSOKO",
        description: "Contacter Silamakan KAMISSOKO, Développeur Full Stack diplômé de l’EEMI Paris et ouvert aux opportunités professionnelles.",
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
      badge: "Ouvert aux opportunités professionnelles",
      role: "Développeur Full Stack",
      name: profile.name,
      description:
        "Développeur Full Stack diplômé d’un Bac+5 à l’EEMI Paris, je conçois des applications web, des API REST et des solutions métier. Mes expériences et mes projets associent développement, bases de données SQL, tests automatisés et déploiement. Ouvert à de nouvelles opportunités professionnelles.",
      ctaProjects: "Voir mes projets",
      ctaCv: "Télécharger mon CV",
      ctaContact: "Me contacter",
      locationTag: "Paris, Île-de-France",
      rhythmTag: "Stage, CDI ou CDD",
      availabilityTag: "Disponible immédiatement",
      portraitRole: "Développeur Full Stack",
      portraitDegree: profile.degree.fr,
    },
    home: {
      skills: {
        title: "Compétences principales",
        description:
          "Des compétences reliées aux projets et stages où elles sont utilisées. Les autres technologies listées dans le CV restent identifiées séparément.",
      },
      experiences: {
        title: "Expériences professionnelles",
        intro:
          "Trois stages en développement full stack et backend, présentés avec leurs dates et technologies respectives.",
        technologiesLabel: "Technologies",
        cta: "Voir tout mon parcours",
      },
      projects: {
        title: "Projets en vedette",
        description:
          "Mobili, NutriSmart et Streemi illustrent mon travail sur des applications web, les données et leur déploiement.",
        cta: "Voir tous les projets",
      },
      contact: {
        title: "Un projet ou une opportunité ?",
        description:
          "Je suis ouvert aux échanges autour d’un poste, d’un stage ou d’un projet web. Contactez-moi pour en discuter.",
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
      },
      additionalTitle: "Autres technologies mentionnées dans le CV",
      additionalDescription:
        "Java / Spring Boot, Angular, Laravel, Kubernetes et Ansible apparaissent dans le CV ; aucun contexte de projet ou de stage n’est précisé ici.",
    },
    projectCard: {
      source: "Code source",
      viewProject: "Voir le projet",
      previewUnavailable: "Aperçu du projet indisponible",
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
    },
    projectsPage: {
      title: "Projets",
      description:
        "Une sélection de projets web, avec leur contexte, leur objectif métier, leurs technologies et leurs liens.",
    },
    about: {
      title: "À propos",
      experience: {
        title: "Parcours professionnel",
        technologies: "Stack",
        contributions: "Contributions",
      },
      paragraphs: [
        "Je suis Silamakan KAMISSOKO, développeur Full Stack diplômé d’un Bac+5 à l’EEMI Paris. J’aime concevoir des applications web utiles et fiables, des API aux bases de données et aux interfaces utilisateur.",
        "Mon expérience professionnelle comprend des stages chez Wave Transport, Akilee et Soelog. Mes projets personnels et académiques m’ont également permis de travailler sur les tests automatisés, les pipelines CI/CD et le suivi d’applications déployées.",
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
          { name: "Anglais", level: "B2 · Intermédiaire" },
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
        "Développeur Full Stack diplômé de l’EEMI Paris, je suis ouvert aux opportunités professionnelles et disponible pour un stage, un CDI ou un CDD. Parlons de votre recrutement ou de votre besoin produit.",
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
        email: "Email",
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
    footer: {
      message: "Portfolio conçu avec Next.js & TailwindCSS — © 2026 Silamakan K.",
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
        title: "Silamakan KAMISSOKO — Full-Stack Developer | Portfolio",
        description: "Full-Stack Developer with a degree from EEMI Paris. Explore his experience, internships, web projects, and skills.",
      },
      about: {
        title: "About — Full-Stack Developer | Silamakan KAMISSOKO",
        description: "Professional experience, internships, education, and languages of Silamakan KAMISSOKO, an EEMI Paris Full-Stack Developer.",
      },
      projects: {
        title: "Web Projects — Full-Stack Developer | Silamakan KAMISSOKO",
        description: "Explore web projects by Silamakan KAMISSOKO, Full-Stack Developer: applications, APIs, databases, testing, and deployment.",
      },
      contact: {
        title: "Contact — Full-Stack Developer | Silamakan KAMISSOKO",
        description: "Contact Silamakan KAMISSOKO, an EEMI Paris Full-Stack Developer open to professional opportunities.",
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
      badge: "Open to professional opportunities",
      role: "Full-Stack Developer",
      name: profile.name,
      description:
        "I’m a Full-Stack Developer with a Bac+5 degree from EEMI Paris. I build web applications, REST APIs, and business solutions. My experience and projects combine software development, SQL databases, automated testing, and deployment. I’m open to new professional opportunities.",
      ctaProjects: "View my projects",
      ctaCv: "Download my CV",
      ctaContact: "Get in touch",
      locationTag: "Paris, Île-de-France",
      rhythmTag: "Internship, permanent or fixed-term",
      availabilityTag: "Available immediately",
      portraitRole: "Full-Stack Developer",
      portraitDegree: profile.degree.en,
    },
    home: {
      skills: {
        title: "Core Skills",
        description:
          "Skills are linked to the projects and internships where they are used. Other technologies listed on the CV are identified separately.",
      },
      experiences: {
        title: "Professional Experience",
        intro:
          "Three full-stack and backend internships, each listed with its dates and technologies.",
        technologiesLabel: "Technologies",
        cta: "Explore my journey",
      },
      projects: {
        title: "Featured Projects",
        description:
          "Mobili, NutriSmart, and Streemi showcase my work on web applications, data, and deployment.",
        cta: "See all projects",
      },
      contact: {
        title: "A project or opportunity?",
        description:
          "I’m open to conversations about a role, internship, or web project. Get in touch and let’s talk.",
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
      },
      additionalTitle: "Other technologies listed on the CV",
      additionalDescription:
        "Java / Spring Boot, Angular, Laravel, Kubernetes, and Ansible appear on the CV; no project or internship context is specified here.",
    },
    projectCard: {
      source: "Source code",
      viewProject: "View project",
      previewUnavailable: "Project preview unavailable",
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
    },
    projectsPage: {
      title: "Projects",
      description:
        "A selection of web projects, with their context, purpose, technologies, and links.",
    },
    about: {
      title: "About",
      experience: {
        title: "Professional Experience",
        technologies: "Stack",
        contributions: "Contributions",
      },
      paragraphs: [
        "I’m Silamakan KAMISSOKO, a Full-Stack Developer with a Bac+5 degree from EEMI Paris. I enjoy building useful, reliable web applications and working across APIs, databases, and user interfaces.",
        "My professional experience includes internships at Wave Transport, Akilee, and Soelog. My personal and academic projects have also given me experience with automated testing, CI/CD, and monitoring deployed applications.",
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
          { name: "English", level: "B2 · Intermediate" },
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
        "I’m an EEMI Paris Full-Stack Developer, open to professional opportunities and available for an internship, permanent or fixed-term role. Let’s talk about your hiring needs or product.",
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
    footer: {
      message: "Portfolio built with Next.js & TailwindCSS — © 2026 Silamakan K.",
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
