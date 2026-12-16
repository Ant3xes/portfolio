import type { Lang } from '../i18n/ui';

type L<T> = Record<Lang, T>;

export interface Project {
  slug: L<string>;
  number: string;
  kind: 'client' | 'tool' | 'perso';
  title: string;
  year: string;
  tagline: L<string>;
  status: L<string>;
  problem: L<string>;
  delivered: L<string[]>;
  stack: string[];
  /** Captures (public/media/projets). Vide : la carte affiche un aperçu schématique. */
  images: { src: string; alt: L<string>; mobile?: boolean }[];
  /** Étiquettes affichées dans la fenêtre « navigateur » des cartes quand il n'y a pas de capture. */
  preview?: string[];
  links: { label: L<string>; href: string }[];
  note?: L<string>;
}

export const kindLabel: Record<Project['kind'], L<string>> = {
  client: { fr: 'Client', en: 'Client' },
  tool: { fr: 'Outil métier', en: 'Business tool' },
  perso: { fr: 'Projet perso', en: 'Personal project' },
};

export const projects: Project[] = [
  {
    slug: { fr: 'la-cotriade', en: 'la-cotriade' },
    number: '001',
    kind: 'client',
    title: 'La Cotriade',
    year: '2026',
    tagline: {
      fr: 'Refonte du site WordPress d’un restaurant des Sables-d’Olonne.',
      en: 'Rebuild of the WordPress site of a restaurant in Les Sables-d’Olonne.',
    },
    status: { fr: 'Refonte en cours', en: 'Rebuild in progress' },
    problem: {
      fr: 'Le restaurant voulait un site plus clair, lisible sur téléphone, avec la carte et les menus faciles à trouver, en français et en anglais.',
      en: 'The restaurant wanted a clearer site that reads well on a phone, with the menu easy to find, in French and English.',
    },
    delivered: {
      fr: [
        'Un thème WordPress sur mesure : accueil, carte et menus (plusieurs mises en page à comparer), plateaux à emporter, bons cadeaux, notre histoire, restaurant en images, actualités, contact.',
        'Une version anglaise de chaque page.',
        'Un travail en séries de retours numérotées : chaque série de remarques est reprise, testée, puis montrée sur un site de test.',
        'Des tests automatiques d’affichage sur 27 formats d’écran, du petit téléphone au grand écran.',
        'Des corrections de référencement (SEO) et de contraste préparées avant la mise en ligne.',
      ],
      en: [
        'A custom WordPress theme: home, menu (several layouts to compare), takeaway platters, gift vouchers, our story, restaurant in pictures, news, contact.',
        'An English version of every page.',
        'Work in numbered rounds of feedback: each round of remarks is reworked, tested, then shown on a test site.',
        'Automated display tests across 27 screen formats, from small phones to large screens.',
        'SEO and contrast fixes prepared before going live.',
      ],
    },
    stack: ['WordPress', 'PHP', 'SCSS', 'JavaScript', 'Docker', 'Playwright'],
    images: [
      { src: '/media/projets/la-cotriade-accueil-bureau.webp', alt: { fr: 'Accueil du site de La Cotriade sur ordinateur, plateau de fruits de mer', en: 'La Cotriade home page on desktop, seafood platter' } },
      { src: '/media/projets/la-cotriade-carte-bureau.webp', alt: { fr: 'Page Cartes et menus sur ordinateur', en: 'Menu page on desktop' } },
      { src: '/media/projets/la-cotriade-accueil-mobile.webp', alt: { fr: 'Accueil sur téléphone', en: 'Home page on a phone' }, mobile: true },
      { src: '/media/projets/la-cotriade-carte-mobile.webp', alt: { fr: 'Carte et menus sur téléphone', en: 'Menu page on a phone' }, mobile: true },
    ],
    links: [],
    note: {
      fr: 'Captures du site de test, pas encore en production. Pas de lien public tant que le site n’est pas mis en ligne.',
      en: 'Screenshots of the test site, not live yet. No public link until the site goes live.',
    },
  },
  {
    slug: { fr: 'pdf-to-csv', en: 'pdf-to-csv' },
    number: '002',
    kind: 'tool',
    title: 'pdf-to-csv',
    year: '2026',
    tagline: {
      fr: 'Un outil qui transforme un lot de factures fournisseurs en tableau, puis en CSV.',
      en: 'A tool that turns a batch of supplier invoices into a table, then a CSV.',
    },
    status: { fr: 'Livré, code public', en: 'Delivered, public code' },
    problem: {
      fr: 'Recopier à la main les dates et les montants hors taxes de chaque facture fournisseur prend du temps et produit des erreurs. L’outil a été fait pour ce restaurant.',
      en: 'Copying the date and pre-tax amount of every supplier invoice by hand is slow and error-prone. The tool was built for this restaurant.',
    },
    delivered: {
      fr: [
        'Un lot de PDF ou de photos de factures glissé dans l’application : un fichier = une ligne.',
        'Lecture du texte du PDF, ou reconnaissance de caractères (OCR) pour les scans, avec des règles par fournisseur.',
        'Chaque ligne est pré-remplie puis relue à la main : statut « OK », « À vérifier » ou « Avoir ».',
        'Deux exports CSV prêts pour un tableur français : le détail, et le groupé par fournisseur.',
        'Aucun modèle d’IA ni service externe : tout reste sur l’ordinateur. Application de bureau pour macOS.',
      ],
      en: [
        'A batch of PDFs or invoice photos dropped into the app: one file = one row.',
        'PDF text reading, or optical character recognition (OCR) for scans, with per-supplier rules.',
        'Each row is pre-filled then reviewed by hand: status “OK”, “To check” or “Credit note”.',
        'Two CSV exports ready for a French spreadsheet: detailed, and grouped by supplier.',
        'No AI model or external service: everything stays on the computer. Desktop app for macOS.',
      ],
    },
    stack: ['Python', 'Flask', 'JavaScript', 'Tesseract OCR', 'pdfplumber', 'YAML'],
    images: [],
    preview: ['fichier', 'emetteur', 'date', 'montant_ht', 'statut', 'type'],
    links: [
      { label: { fr: 'Code sur GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Ant3xes/pdf-to-csv' },
    ],
  },
  {
    slug: { fr: 'budget-web-app', en: 'budget-web-app' },
    number: '003',
    kind: 'perso',
    title: 'budget_web_app',
    year: '2026',
    tagline: {
      fr: 'Une application web de suivi de budget et de comptes bancaires, avec des espaces isolés par utilisateur.',
      en: 'A web app to track a budget and bank accounts, with a separate space for each user.',
    },
    status: { fr: 'Projet perso, code public', en: 'Personal project, public code' },
    problem: {
      fr: 'Suivre ses comptes et son budget dans un tableur devient vite pénible. J’ai construit l’outil dont j’avais besoin : un propriétaire et quelques amis invités, chacun dans un espace totalement séparé.',
      en: 'Tracking accounts and a budget in a spreadsheet gets tedious. I built the tool I needed: one owner and a few invited friends, each in a fully separate space.',
    },
    delivered: {
      fr: [
        'Connexion, invitations et comptes ; chaque utilisateur ne voit que ses données (sécurité au niveau des lignes de la base).',
        'Transactions, catégories, virements, import de relevés CSV/Excel avec règles d’import.',
        'Budgets par enveloppes, charges fixes, objectifs d’épargne, tableau de bord avec graphiques.',
        'Mode sombre, tests unitaires et de bout en bout, déploiement continu.',
      ],
      en: [
        'Login, invitations and accounts; each user only sees their own data (row-level security in the database).',
        'Transactions, categories, transfers, CSV/Excel statement import with import rules.',
        'Envelope budgets, fixed costs, savings goals, a dashboard with charts.',
        'Dark mode, unit and end-to-end tests, continuous deployment.',
      ],
    },
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Zod', 'Recharts', 'Vitest', 'Playwright'],
    images: [],
    preview: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    links: [
      { label: { fr: 'Code sur GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Ant3xes/budget_web_app' },
    ],
    note: {
      fr: 'Pas de capture : l’application contient des données bancaires personnelles.',
      en: 'No screenshot: the app holds personal bank data.',
    },
  },
];

export const projectPath = (p: Project, lang: Lang) => (lang === 'fr' ? `/projets/${p.slug.fr}/` : `/en/projects/${p.slug.en}/`);
