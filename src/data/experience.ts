import type { Lang } from '../i18n/ui';

type L<T> = Record<Lang, T>;

export interface Job {
  period: string;
  company: string;
  logo?: string;
  role: L<string>;
  place?: string;
  summary: L<string>;
  points: L<string[]>;
  stack: string[];
}

// Sources : CV (PDF) + export LinkedIn. Dassault Systèmes reste générique : aucun outil interne, aucun chiffre de performance.
export const jobs: Job[] = [
  {
    period: '2026 –',
    company: 'Freelance',
    role: { fr: 'Développeur web freelance', en: 'Freelance web developer' },
    summary: {
      fr: 'Sites, outils métier et agents IA pour des PME, en forfait ou en régie.',
      en: 'Websites, business tools and AI agents for small businesses, fixed-price or time & materials.',
    },
    points: {
      fr: [
        'Refonte du site WordPress d’un restaurant (en cours) et outil de traitement de factures pour ce même client.',
        'Application web de suivi de budget (projet perso) et ce portfolio.',
      ],
      en: [
        'Rebuild of a restaurant’s WordPress site (in progress) and an invoice-processing tool for the same client.',
        'A personal budget-tracking web app and this portfolio.',
      ],
    },
    stack: ['TypeScript', 'React', 'Next.js', 'Astro', 'Supabase', 'Tailwind CSS', 'WordPress', 'Python'],
  },
  {
    period: '2024 – 2026',
    company: 'Dassault Systèmes',
    logo: 'dassault.png',
    role: { fr: 'Ingénieur logiciel', en: 'Software engineer' },
    place: 'Vélizy-Villacoublay',
    summary: {
      fr: 'Équipe qui publie et exploite des données de modélisation système côté Cloud.',
      en: 'Team publishing and operating system-modelling data on the Cloud side.',
    },
    points: {
      fr: [
        'Développement d’APIs de requêtage de données et de gestion d’historique / versioning des modèles (Java).',
        'Conception d’une architecture d’adapters qui fédère les recherches de plusieurs domaines derrière une API REST commune.',
        'Intégration de modèles techniques dans une expérience web (JavaScript, iframe).',
        'Conception et maintenance de tests automatisés (PageObject, multi-appareils, Jasmine, Karma).',
        'Spécifications fonctionnelles et cadrage des besoins avant le développement ; travail à distance avec des équipes QA (Inde) et R&D (Lituanie).',
      ],
      en: [
        'Development of data-query APIs and model history / versioning (Java).',
        'Design of an adapter architecture that federates searches from several domains behind one common REST API.',
        'Integration of technical models in a web experience (JavaScript, iframe).',
        'Design and maintenance of automated tests (PageObject, multi-device, Jasmine, Karma).',
        'Functional specifications and requirements scoping before development; remote work with QA (India) and R&D (Lithuania) teams.',
      ],
    },
    stack: ['Java', 'JavaScript', 'REST', 'Jasmine', 'Karma', 'Gradle', 'GitLab CI', 'JIRA'],
  },
  {
    period: '2022 – 2023',
    company: 'Viveris',
    logo: 'viveris.png',
    role: { fr: 'Développeur front-end (alternance)', en: 'Front-end developer (work-study)' },
    place: 'Boulogne-Billancourt',
    summary: {
      fr: 'Un outil interne qui a servi de test pour Flutter, puis des fonctionnalités sur une grande plateforme React.',
      en: 'An internal tool that served as a Flutter trial, then features on a large React platform.',
    },
    points: {
      fr: [
        'Application de gestion de congés développée de zéro en Flutter, utilisée en interne : architecture et contribution UX/UI.',
        'Développement de fonctionnalités sur une plateforme React à grande échelle.',
        'Pipelines GitLab, revues de merge requests, suivi en Agile/Scrum avec JIRA.',
      ],
      en: [
        'Leave-management app built from scratch in Flutter and used internally: architecture and UX/UI contribution.',
        'Feature development on a large-scale React platform.',
        'GitLab pipelines, merge-request reviews, Agile/Scrum with JIRA.',
      ],
    },
    stack: ['Flutter', 'React', 'GitLab CI', 'JIRA'],
  },
  {
    period: '2021 – 2022',
    company: 'BNP Paribas Leasing Solutions',
    logo: 'bnp-leasing.png',
    role: { fr: 'Analyste développeur (alternance)', en: 'Developer analyst (work-study)' },
    place: 'Nanterre',
    summary: {
      fr: 'Refonte de la gestion des contrats de leasing, en cycle en V.',
      en: 'Rebuild of the leasing-contract management system, V-model.',
    },
    points: {
      fr: [
        'Application Java Spring Boot pour la gestion des événements liés aux contrats de leasing.',
        'Migration Java, tests unitaires JUnit5, intégration continue avec Jenkins, journalisation Log4j2.',
        'Participation au cycle complet jusqu’à la mise en production ; documentation d’API avec Swagger.',
      ],
      en: [
        'Java Spring Boot application managing events tied to leasing contracts.',
        'Java migration, JUnit5 unit tests, continuous integration with Jenkins, Log4j2 logging.',
        'Involved in the whole cycle up to production; API documentation with Swagger.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'JUnit5', 'Jenkins', 'Log4j2', 'Swagger'],
  },
  {
    period: '2019 – 2021',
    company: 'BNP Paribas Personal Finance',
    logo: 'bnp-personal.png',
    role: { fr: 'Administrateur API (alternance)', en: 'API administrator (work-study)' },
    place: 'Levallois-Perret',
    summary: {
      fr: 'Déploiement et supervision d’APIs, avec les outils de monitoring.',
      en: 'API deployment and supervision, with monitoring tools.',
    },
    points: {
      fr: [
        'Déploiement d’APIs avec Axway API Management, bases de sécurité applicative (JWT, OAuth2, OpenID Connect).',
        'Développement d’un token JWT en PHP.',
        'Analyse des logs avec Splunk (SPL) pour le reporting du trafic, et un outil de surveillance avec alerte en cas d’anomalie majeure.',
      ],
      en: [
        'API deployment with Axway API Management, application-security basics (JWT, OAuth2, OpenID Connect).',
        'Development of a JWT token in PHP.',
        'Log analysis with Splunk (SPL) for API traffic reporting, and a monitoring tool that alerts on major anomalies.',
      ],
    },
    stack: ['Axway', 'JWT', 'OAuth2', 'OpenID Connect', 'PHP', 'Splunk'],
  },
  {
    period: '2017 – 2019',
    company: 'Veolia',
    logo: 'veolia.svg',
    role: { fr: 'Développeur automatisation de tests (alternance)', en: 'Test automation developer (work-study)' },
    place: 'Nanterre',
    summary: {
      fr: 'Test et qualité d’une application web de gestion des déchets spéciaux, en cycle en V.',
      en: 'Testing and quality for a special-waste management web application, V-model.',
    },
    points: {
      fr: [
        'Conception de cas de test et tests d’intégration, suivis dans JIRA.',
        'Automatisation des tests de l’application web en C# .NET avec Selenium.',
      ],
      en: [
        'Test-case design and integration tests, tracked in JIRA.',
        'Web application test automation in C# .NET with Selenium.',
      ],
    },
    stack: ['C#', '.NET', 'Selenium', 'JIRA'],
  },
];

export const education: { period: string; school: string; title: L<string> }[] = [
  { period: '2022 – 2023', school: 'EFREI Paris', title: { fr: 'Master 2 — Dev Manager Full Stack', en: 'Master 2 — Full Stack Dev Manager' } },
  { period: '2019 – 2021', school: 'EFREI Paris', title: { fr: 'Master 1 — Concepteur Développeur Web et Mobile', en: 'Master 1 — Web and Mobile Developer' } },
];
