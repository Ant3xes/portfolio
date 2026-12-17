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
  /** Courte explication affichée sur la carte de l’accueil. */
  summary: L<string>;
  /** Petite étiquette à droite du numéro sur la carte (état du code, du site). */
  tag: L<string>;
  /** Adresse affichée dans la barre de la fausse fenêtre de navigateur. */
  frameUrl: L<string>;
  /** Démo muette : public/media/projets/<slug>/demo.{webm,mp4} + poster.jpg (dépôt : #15). */
  video: { alt: L<string> };
  problem: L<string>;
  delivered: L<string[]>;
  stack: string[];
  /** Captures complémentaires (public/media/projets), affichées sur la page du projet. */
  images: { src: string; alt: L<string>; mobile?: boolean }[];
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
    summary: {
      fr: 'Un thème WordPress sur mesure pour un restaurant : carte, menus, plateaux à emporter et bons cadeaux, en français et en anglais.',
      en: 'A custom WordPress theme for a restaurant: menu, set menus, takeaway platters and gift vouchers, in French and English.',
    },
    tag: { fr: 'Préproduction', en: 'Staging' },
    frameUrl: { fr: 'la-cotriade · préproduction', en: 'la-cotriade · staging' },
    video: { alt: { fr: 'Démonstration muette du site de test de La Cotriade : accueil, puis pages Cartes et menus et Plateaux à emporter.', en: 'Silent demo of the La Cotriade test site: home, then the menu and takeaway platters pages.' } },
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
      fr: 'Vidéo et captures du site de test (prix masqués), pas encore en production. Pas de lien public tant que le site n’est pas mis en ligne.',
      en: 'Video and screenshots of the test site (prices hidden), not live yet. No public link until the site goes live.',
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
    summary: {
      fr: 'Glissez un lot de factures fournisseurs : chaque fichier devient une ligne à relire, puis un export CSV pour le tableur.',
      en: 'Drop in a batch of supplier invoices: each file becomes a row to review, then a CSV export for the spreadsheet.',
    },
    tag: { fr: 'Code public', en: 'Public code' },
    frameUrl: { fr: 'pdf-to-csv · application locale', en: 'pdf-to-csv · local app' },
    video: { alt: { fr: 'Démonstration muette de pdf-to-csv sur trois factures inventées : import, relecture des lignes, export CSV.', en: 'Silent demo of pdf-to-csv on three made-up invoices: import, row review, CSV export.' } },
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
    summary: {
      fr: 'Transactions, import de relevés, budgets par enveloppes et objectifs d’épargne, avec un tableau de bord à graphiques.',
      en: 'Transactions, statement import, envelope budgets and savings goals, with a dashboard of charts.',
    },
    tag: { fr: 'Code public', en: 'Public code' },
    frameUrl: { fr: 'budget_web_app · local', en: 'budget_web_app · local' },
    video: { alt: { fr: 'Démonstration muette de budget_web_app sur le jeu de données fictif du dépôt : tableau de bord, transactions, comptes.', en: 'Silent demo of budget_web_app on the repository’s fictional dataset: dashboard, transactions, accounts.' } },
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
    links: [
      { label: { fr: 'Code sur GitHub', en: 'Code on GitHub' }, href: 'https://github.com/Ant3xes/budget_web_app' },
    ],
    note: {
      fr: 'La vidéo montre le jeu de démonstration fictif du dépôt : aucune donnée bancaire réelle.',
      en: 'The video shows the repository’s fictional demo dataset: no real bank data.',
    },
  },
  {
    slug: { fr: 'hermes-hq', en: 'hermes-hq' },
    number: '004',
    kind: 'perso',
    title: 'Hermes HQ',
    year: '2026',
    tagline: {
      fr: 'Un tableau de bord pour superviser mes agents IA Hermes : qui travaille sur quoi, et ce qui attend ma réponse.',
      en: 'A dashboard to supervise my Hermes AI agents: who is working on what, and what is waiting for my answer.',
    },
    status: { fr: 'Usage personnel, code privé', en: 'Personal use, private code' },
    summary: {
      fr: 'Un bureau en pixel art avec un avatar par agent, un Kanban léger par projet et une file des réponses attendues, installable sur téléphone.',
      en: 'A pixel-art office with one avatar per agent, a light Kanban per project and a queue of pending answers, installable on a phone.',
    },
    tag: { fr: 'Code privé', en: 'Private code' },
    frameUrl: { fr: 'hermes-hq · démo locale', en: 'hermes-hq · local demo' },
    video: {
      alt: {
        fr: 'Démonstration muette de Hermes HQ sur des données fictives : le bureau des agents puis le Kanban.',
        en: 'Silent demo of Hermes HQ on fictional data: the agents’ office, then the Kanban.',
      },
    },
    problem: {
      fr: 'Quand plusieurs agents IA travaillent en parallèle, il faut vite savoir qui fait quoi, ce qui est bloqué et ce qui attend une décision humaine. Hermes fournit déjà son propre tableau de bord ; celui-ci ajoute une vue centrée sur les agents et sur ce qui demande ma réponse.',
      en: 'When several AI agents work in parallel, you need to see quickly who is doing what, what is blocked and what is waiting for a human decision. Hermes already ships its own dashboard; this one adds a view centred on the agents and on what needs my answer.',
    },
    delivered: {
      fr: [
        'Une vue par agent : la carte en cours, le projet, la durée et le dernier signe de vie.',
        'Un bureau en pixel art où chaque agent a son avatar et son poste de travail.',
        'Un Kanban léger par projet (à faire, prêt, bloqué, en cours, en review, terminé), filtrable par agent et par projet.',
        'Une file « À traiter » : réponses attendues, reviews et relances, avec des actions simples (débloquer, valider, demander des changements).',
        'Des livrables lisibles : les rapports en Markdown s’affichent dans l’application, depuis une liste de dossiers autorisés.',
        'Un suivi de la dépense IA par jour et des quotas en cours.',
        'Une application web installable sur téléphone, à accès restreint. Elle lit les données de l’orchestrateur sans jamais y écrire : seule sa propre base est modifiée.',
      ],
      en: [
        'A per-agent view: the current card, the project, the duration and the last sign of life.',
        'A pixel-art office where each agent has an avatar and a desk.',
        'A light Kanban per project (to do, ready, blocked, running, in review, done), filterable by agent and by project.',
        'A “To handle” queue: pending answers, reviews and follow-ups, with simple actions (unblock, approve, request changes).',
        'Readable deliverables: Markdown reports are displayed inside the app, from a list of allowed folders.',
        'A daily view of AI spending and current quotas.',
        'A web app installable on a phone, with restricted access. It reads the orchestrator’s data without ever writing to it: only its own database is modified.',
      ],
    },
    stack: ['Next.js', 'TypeScript', 'React', 'SQLite', 'Zod', 'Vitest', 'Playwright'],
    images: [],
    links: [],
    note: {
      fr: 'Le code est privé. La démonstration tourne sur des données fictives, sans connexion à une vraie instance Hermes.',
      en: 'The code is private. The demo runs on fictional data, without any connection to a real Hermes instance.',
    },
  },
];

export const projectPath = (p: Project, lang: Lang) => (lang === 'fr' ? `/projets/${p.slug.fr}/` : `/en/projects/${p.slug.en}/`);
