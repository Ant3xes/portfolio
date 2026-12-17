export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;

export const EMAIL = 'contact@romain-pereira.fr';
export const LINKEDIN = 'https://www.linkedin.com/in/romain-pereira-652147146/';
export const CV_PATHS = { fr: '/cv/', en: '/en/cv/' } as const;

export const ui = {
  fr: {
    htmlLang: 'fr',
    title: 'Romain Pereira — Développeur web freelance',
    description:
      'Romain Pereira, développeur web freelance et ingénieur logiciel. Projets au forfait et missions en régie.',
    skip: 'Aller au contenu',
    loading: 'Chargement',
    nav: { offers: 'Offre', projects: 'Projets', experience: 'Expérience', contact: 'Contact' },
    dock: { label: 'Navigation principale', home: 'Accueil', cv: 'CV', light: 'Passer au thème clair', dark: 'Passer au thème sombre' },
    roles: ['Développeur web freelance', 'Développeur React & Next.js', 'Ingénieur logiciel'],
    rolePause: 'Mettre en pause le défilement des intitulés',
    intro: [
      'Je développe des logiciels depuis 2017.',
      'Aujourd’hui, je conçois et développe des sites et des applications web avec React et Next.js.',
      'En freelance, j’accompagne des PME, des agences et des équipes produit.',
    ],
    available: 'Disponible pour des missions freelance',
    info: {
      title: 'En bref',
      jobLabel: 'Métier',
      place: 'Châtillon / Paris, France',
      placeLabel: 'Lieu',
      clock: 'Heure à Paris',
      mail: 'E-mail',
    },
    photoAlt: 'Portrait de Romain Pereira',
    photoSwap: 'Changer de portrait (avec son)',
    offers: {
      title: 'Offre',
      work: [
        { title: 'Projet au forfait', who: 'PME', text: 'Périmètre et prix fixés au devis, avant de commencer.' },
        { title: 'Mission en régie', who: 'ESN, agences, équipes produit', text: 'Renfort d’équipe sur la durée, au taux journalier.' },
      ],
    },
    contact: {
      title: 'Contact',
      lead: 'Un projet, une mission ? Écrivez-moi.',
      button: 'Écrire un e-mail',
      mail: 'Mail',
      reply: 'Réponse sous 24 h',
    },
    slots: {
      projects: 'Projets',
      experience: 'Expérience',
      lowrecord: 'Low Record',
      passions: 'Passions',
      stack: 'Stack',
      github: 'GitHub',
    },
    soon: 'Bientôt',
    footer: 'Romain Pereira',
    notFound: { title: 'Page introuvable', text: 'Cette page n’existe pas.', back: 'Retour à l’accueil' },
  },
  en: {
    htmlLang: 'en',
    title: 'Romain Pereira — Freelance web developer',
    description:
      'Romain Pereira, freelance web developer and software engineer. Fixed-price projects and freelance assignments.',
    skip: 'Skip to content',
    loading: 'Loading',
    nav: { offers: 'Services', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    dock: { label: 'Primary navigation', home: 'Home', cv: 'CV', light: 'Switch to light theme', dark: 'Switch to dark theme' },
    roles: ['Freelance web developer', 'React & Next.js developer', 'Software engineer'],
    rolePause: 'Pause rotating job titles',
    intro: [
      'I’ve been building software since 2017.',
      'Today I design and develop websites and web apps with React and Next.js.',
      'As a freelancer, I work with small businesses, agencies and product teams.',
    ],
    available: 'Available for freelance missions',
    info: {
      title: 'Overview',
      jobLabel: 'Role',
      place: 'Châtillon / Paris, France',
      placeLabel: 'Location',
      clock: 'Time in Paris',
      mail: 'Email',
    },
    photoAlt: 'Portrait of Romain Pereira',
    photoSwap: 'Switch portrait (with sound)',
    offers: {
      title: 'Services',
      work: [
        { title: 'Fixed-price project', who: 'Small businesses', text: 'Scope and price agreed in a quote before we start.' },
        { title: 'Time & materials engagement', who: 'Consultancies, agencies, product teams', text: 'Team reinforcement over time, billed at a day rate.' },
      ],
    },
    contact: {
      title: 'Contact',
      lead: 'A project, a mission? Write to me.',
      button: 'Send an email',
      mail: 'Email',
      reply: 'Reply within 24 h',
    },
    slots: {
      projects: 'Projects',
      experience: 'Experience',
      lowrecord: 'Low Record',
      passions: 'Interests',
      stack: 'Stack',
      github: 'GitHub',
    },
    soon: 'Coming soon',
    footer: 'Romain Pereira',
    notFound: { title: 'Page not found', text: 'This page does not exist.', back: 'Back to home' },
  },
} as const;
