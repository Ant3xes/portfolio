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
      'Parcours : finance, services et édition de logiciels.',
      'Web : sites et applications sur mesure avec React et Next.js.',
      'Back-end : API et bases de données, avec Java Spring Boot et Supabase.',
      'IA : une équipe d’agents spécialisés (architecture, code, design, relecture) que je pilote, du cadrage à la mise en ligne.',
    ],
    // Mots de l’intro qui montrent une image au survol : recopiés tels quels des lignes ci-dessus.
    introHover: { web: 'sites et applications sur mesure', companies: 'finance, services et édition de logiciels', agents: 'équipe d’agents spécialisés' },
    available: 'Disponible',
    info: {
      place: 'Paris, France',
      clock: 'Heure à Paris :',
      age: (years: number) => `${years} ${years === 1 ? 'an' : 'ans'}`,
    },
    photoAlt: 'Portrait de Romain Pereira',
    photoSwap: 'Changer de photo',
    game: {
      label: 'Mini-jeu de tir spatial',
      canvas: 'Terrain du jeu de tir spatial',
      hint: 'Flèches, ZQSD, WASD ou souris : piloter. Espace ou clic : tirer. Échap : pause.',
      touch: 'Glissez sur le terrain pour piloter. Le vaisseau tire tant que vous touchez l’écran.',
      play: 'Jouer',
      pause: 'Pause',
      resume: 'Reprendre',
      replay: 'Rejouer',
      paused: 'En pause',
      over: 'Perdu',
      score: 'Score',
      best: 'Record',
      lives: 'Vies',
    },
    offers: {
      title: 'Offre',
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
        },
      ],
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
      'Background: finance, services and software publishing.',
      'Web: custom websites and apps with React and Next.js.',
      'Back-end: APIs and databases, with Java Spring Boot and Supabase.',
      'AI: a team of specialised agents (architecture, code, design, review) that I lead, from scoping to going live.',
    ],
    introHover: { web: 'custom websites and apps', companies: 'finance, services and software publishing', agents: 'team of specialised agents' },
    available: 'Available',
    info: {
      place: 'Paris, France',
      clock: 'Paris time:',
      age: (years: number) => `${years} ${years === 1 ? 'year' : 'years'} old`,
    },
    photoAlt: 'Portrait of Romain Pereira',
    photoSwap: 'Switch photo',
    game: {
      label: 'Space shooter mini game',
      canvas: 'Space shooter playfield',
      hint: 'Arrows, WASD, ZQSD or mouse: steer. Space or click: fire. Esc: pause.',
      touch: 'Drag across the playfield to steer. Your ship fires as long as you touch the screen.',
      play: 'Play',
      pause: 'Pause',
      resume: 'Resume',
      replay: 'Play again',
      paused: 'Paused',
      over: 'Game over',
      score: 'Score',
      best: 'Best',
      lives: 'Lives',
    },
    offers: {
      title: 'Services',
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
        },
      ],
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
