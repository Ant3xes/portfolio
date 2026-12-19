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
      'Romain Pereira, développeur web freelance. Projets au forfait et missions en régie.',
    skip: 'Aller au contenu',
    loading: 'Chargement',
    nav: { offers: 'Offre', projects: 'Projets', experience: 'Expérience', contact: 'Contact' },
    dock: { label: 'Navigation principale', home: 'Accueil', cv: 'CV', light: 'Passer au thème clair', dark: 'Passer au thème sombre' },
    role: { prefix: 'Développeur', separator: ' ', suffixes: ['web freelance', 'React & Next.js', 'full-stack'], label: 'Développeur web freelance full-stack (React & Next.js)' },
    intro: [
      'Développeur depuis 2017, aujourd’hui à mon compte.',
      'J’ai travaillé dans la finance, les services et l’édition de logiciels : automatisation, intégration d’API, interfaces web et services cloud.',
      'Je propose des sites et des applications web sur mesure, du cadrage à la mise en ligne, ou du renfort dans une équipe existante. Je m’occupe aussi du suivi après la livraison.',
    ],
    available: 'Disponible pour des missions freelance',
    info: {
      place: 'Châtillon / Paris, France',
      clock: 'Heure à Paris :',
      age: (years: number) => `${years} ${years === 1 ? 'an' : 'ans'}`,
    },
    photoAlt: 'Portrait de Romain Pereira',
    offers: {
      title: 'Offre',
      gets: 'Ce que vous obtenez',
      example: 'Exemple dans le portfolio',
      work: [
        {
          title: 'Projet au forfait',
          text: 'Périmètre et prix fixés au devis, avant de commencer.',
          gets: [
            'Un périmètre écrit et validé avant le premier jour',
            'Un site ou une application livré de bout en bout',
            'Des points d’étape pour voir l’avancement et ajuster',
            'Une documentation de passation',
          ],
          project: 'la-cotriade',
        },
        {
          title: 'Mission en régie',
          text: 'Renfort d’équipe sur la durée, au taux journalier.',
          gets: [
            'Un développeur intégré à votre équipe et à vos outils',
            'Du code versionné et testé, relu comme le reste',
            'Un suivi clair de ce qui avance, semaine après semaine',
            'Une durée adaptable selon l’évolution du besoin',
          ],
          project: 'pdf-to-csv',
        },
      ],
      terms: {
        title: 'Modalités',
        items: ['À distance ou sur site en Île-de-France', 'Disponibilité : à discuter ensemble', 'Démarrage : après un premier échange'],
        button: 'Me contacter',
      },
      process: {
        title: 'Comment je travaille',
        steps: [
          { title: 'Appel', text: 'On fait connaissance et on parle de votre besoin.' },
          { title: 'Devis ou cadrage', text: 'Je chiffre un forfait ou je cadre la mission.' },
          { title: 'Livraisons régulières', text: 'Vous voyez le travail avancer par petites étapes.' },
          { title: 'Mise en ligne et suivi', text: 'Je publie, puis j’assure la maintenance.' },
        ],
      },
    },
    contact: {
      title: 'Contact',
      button: 'Écrire un e-mail',
      mail: 'Mail',
    },
    slots: {
      projects: 'Projets',
      experience: 'Expérience',
      lowrecord: 'Low Record',
      passions: 'Passions',
      travel: 'Voyages',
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
      'Romain Pereira, freelance web developer. Fixed-price projects and freelance assignments.',
    skip: 'Skip to content',
    loading: 'Loading',
    nav: { offers: 'Services', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    dock: { label: 'Primary navigation', home: 'Home', cv: 'CV', light: 'Switch to light theme', dark: 'Switch to dark theme' },
    role: { prefix: 'Developer', separator: ' — ', suffixes: ['freelance web', 'React & Next.js', 'full-stack'], label: 'Freelance full-stack web developer (React & Next.js)' },
    intro: [
      'Developer since 2017, now working for myself.',
      'I’ve worked in finance, services and software publishing: automation, API integration, web interfaces and cloud services.',
      'I offer custom websites and web apps, from scoping to going live, or extra hands inside an existing team. I also look after things once delivered.',
    ],
    available: 'Available for freelance missions',
    info: {
      place: 'Châtillon / Paris, France',
      clock: 'Paris time:',
      age: (years: number) => `${years} ${years === 1 ? 'year' : 'years'} old`,
    },
    photoAlt: 'Portrait of Romain Pereira',
    offers: {
      title: 'Services',
      gets: 'What you get',
      example: 'Example from the portfolio',
      work: [
        {
          title: 'Fixed-price project',
          text: 'Scope and price agreed in a quote before we start.',
          gets: [
            'A written scope, agreed before day one',
            'A website or app delivered end to end',
            'Regular check-ins to see progress and adjust',
            'Handover documentation',
          ],
          project: 'la-cotriade',
        },
        {
          title: 'Time & materials engagement',
          text: 'Team reinforcement over time, billed at a day rate.',
          gets: [
            'A developer working inside your team and tools',
            'Version-controlled, tested code, reviewed like the rest',
            'A clear view of what moves forward, week after week',
            'A duration that adapts as your needs change',
          ],
          project: 'pdf-to-csv',
        },
      ],
      terms: {
        title: 'Terms',
        items: ['Remote or on site in Île-de-France', 'Availability: to be discussed together', 'Start: after a first conversation'],
        button: 'Get in touch',
      },
      process: {
        title: 'How I work',
        steps: [
          { title: 'Call', text: 'We get to know each other and talk about your need.' },
          { title: 'Quote or scoping', text: 'I price a fixed project or scope the engagement.' },
          { title: 'Regular deliveries', text: 'You see the work move forward in small steps.' },
          { title: 'Go-live and follow-up', text: 'I ship it, then handle maintenance.' },
        ],
      },
    },
    contact: {
      title: 'Contact',
      button: 'Send an email',
      mail: 'Email',
    },
    slots: {
      projects: 'Projects',
      experience: 'Experience',
      lowrecord: 'Low Record',
      passions: 'Interests',
      travel: 'Travels',
      stack: 'Stack',
      github: 'GitHub',
    },
    soon: 'Coming soon',
    footer: 'Romain Pereira',
    notFound: { title: 'Page not found', text: 'This page does not exist.', back: 'Back to home' },
  },
} as const;
