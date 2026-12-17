export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;

export const EMAIL = 'contact@romain-pereira.fr';
export const LINKEDIN = 'https://www.linkedin.com/in/romain-pereira-652147146/';

export const ui = {
  fr: {
    htmlLang: 'fr',
    title: 'Romain Pereira — Développeur web freelance',
    description:
      'Romain Pereira, développeur depuis 2017 : applications et sites web, outils métier sur mesure, agents IA. Disponible pour des missions freelance.',
    skip: 'Aller au contenu',
    loading: 'Chargement',
    nav: { offers: 'Offre', projects: 'Projets', experience: 'Expérience', contact: 'Contact' },
    dock: { label: 'Navigation principale', home: 'Accueil', cv: 'CV (PDF)', light: 'Passer au thème clair', dark: 'Passer au thème sombre' },
    tagline: 'Développeur depuis 2017',
    intro: 'Je conçois des applications, des sites et des outils sur mesure pour des PME, des agences et des équipes produit.',
    available: 'Disponible pour des missions freelance',
    info: {
      jobLabel: 'Métier',
      job: 'Développeur web freelance',
      place: 'Châtillon / Paris, France',
      placeLabel: 'Lieu',
      clock: 'Heure à Paris',
      mail: 'E-mail',
      links: 'Liens',
    },
    photoAlt: 'Portrait de Romain Pereira',
    offers: {
      title: 'Offre',
      items: [
        { title: 'Applications et sites web', text: 'Sites vitrines, applications web et back-offices, du cadrage à la mise en ligne.' },
        { title: 'Outils métier sur mesure', text: 'Des outils qui remplacent les tableurs et les tâches répétitives, taillés pour votre activité.' },
        { title: 'Agents IA', text: 'Des assistants qui prennent en charge une tâche précise de votre équipe.', badge: 'Offre en construction' },
      ],
      workTitle: 'Comment travailler ensemble',
      work: [
        { title: 'Projet au forfait', who: 'PME : site, outil métier, agent IA', text: 'Périmètre et prix fixés au devis, avant de commencer.' },
        { title: 'Mission en régie / TJM', who: 'ESN, agences, équipes produit', text: 'Renfort d’équipe sur la durée, au taux journalier.' },
      ],
    },
    contact: {
      title: 'Contact',
      lead: 'Un projet, une mission ? Écrivez-moi.',
      button: 'Écrire un e-mail',
      reply: 'Réponse sous 24 h',
      linkedin: 'LinkedIn',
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
      'Romain Pereira, developer since 2017: web applications and websites, custom business tools, AI agents. Available for freelance missions.',
    skip: 'Skip to content',
    loading: 'Loading',
    nav: { offers: 'Services', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    dock: { label: 'Primary navigation', home: 'Home', cv: 'Résumé (PDF)', light: 'Switch to light theme', dark: 'Switch to dark theme' },
    tagline: 'Developer since 2017',
    intro: 'I build custom applications, websites and tools for small businesses, agencies and product teams.',
    available: 'Available for freelance missions',
    info: {
      jobLabel: 'Role',
      job: 'Freelance web developer',
      place: 'Châtillon / Paris, France',
      placeLabel: 'Location',
      clock: 'Time in Paris',
      mail: 'Email',
      links: 'Links',
    },
    photoAlt: 'Portrait of Romain Pereira',
    offers: {
      title: 'Services',
      items: [
        { title: 'Web applications and websites', text: 'Showcase sites, web apps and back-offices, from scoping to launch.' },
        { title: 'Custom business tools', text: 'Tools that replace spreadsheets and repetitive tasks, tailored to your business.' },
        { title: 'AI agents', text: 'Assistants that take over one specific task for your team.', badge: 'Offer in the making' },
      ],
      workTitle: 'How we can work together',
      work: [
        { title: 'Fixed-price project', who: 'Small businesses: website, business tool, AI agent', text: 'Scope and price agreed in a quote before we start.' },
        { title: 'Time & materials / day rate', who: 'Consultancies, agencies, product teams', text: 'Team reinforcement over time, billed at a day rate.' },
      ],
    },
    contact: {
      title: 'Contact',
      lead: 'A project, a mission? Write to me.',
      button: 'Send an email',
      reply: 'Reply within 24 h',
      linkedin: 'LinkedIn',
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
