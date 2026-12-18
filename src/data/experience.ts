import type { Lang } from '../i18n/ui';

type L<T> = Record<Lang, T>;

export interface Job {
  period: L<string>;
  company: string;
  logo?: string;
  role: L<string>;
  place?: string;
  summary: L<string>;
  points: L<string[]>;
  stack: string[];
}

// Source : export LinkedIn du 17/12/2026 (phrase d'intro et puces reprises mot pour mot ; EN = traduction fidèle).
// `stack` = outils cités dans le texte du poste ; les noms doivent exister dans `techs` (stack.ts).
export const jobs: Job[] = [
  {
    period: { fr: 'nov. 2026 – aujourd’hui', en: 'Nov 2026 – present' },
    company: 'Freelance',
    role: { fr: 'Développeur freelance', en: 'Freelance developer' },
    place: 'Châtillon, Île-de-France, France',
    summary: {
      fr: 'Activité de développement web full-stack en freelance, en sous-traitance ou en renfort d\'équipe pour des ESN, agences et freelances, au forfait ou en régie.',
      en: 'Full-stack web development as a freelancer, subcontracting or reinforcing teams for IT services firms, agencies and freelancers, fixed-price or time & materials.',
    },
    points: {
      fr: [
        'Renfort sur des projets existants : backend Java (Spring Boot, API REST) et front-end React / TypeScript.',
        'Développement d\'applications web sur mesure (espace client, réservation, tableau de bord) en Next.js, TypeScript et Supabase.',
        'Réalisation de sites vitrines avec back-office modifiable par le client (CMS headless), livrables possibles en marque blanche.',
        'Automatisation de tâches et intégration d\'agents IA dans des outils métier (offre en construction).',
        'Cadrage des besoins et rédaction de spécifications fonctionnelles en amont du développement.',
        'Code versionné (Git, GitHub), tests automatisés, mise en production et documentation de passation.',
        'Maintenance et évolutions après livraison.',
        'Travail à distance ou sur site en Île-de-France.',
      ],
      en: [
        'Reinforcement on existing projects: Java backend (Spring Boot, REST API) and React / TypeScript front-end.',
        'Development of custom web applications (customer portal, booking, dashboard) with Next.js, TypeScript and Supabase.',
        'Showcase websites with a back-office the client can edit (headless CMS), white-label delivery possible.',
        'Task automation and integration of AI agents into business tools (offer under construction).',
        'Scoping of needs and writing of functional specifications ahead of development.',
        'Version-controlled code (Git, GitHub), automated tests, production release and handover documentation.',
        'Maintenance and updates after delivery.',
        'Remote work or on site in Île-de-France.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'API REST', 'React', 'TypeScript', 'Next.js', 'Supabase', 'Git', 'GitHub'],
  },
  {
    period: { fr: 'janv. 2024 – nov. 2026', en: 'Jan 2024 – Nov 2026' },
    company: 'Dassault Systèmes',
    logo: 'dassault.png',
    role: { fr: 'Ingénieur logiciel', en: 'Software engineer' },
    place: 'Vélizy-Villacoublay, Île-de-France, France',
    summary: {
      fr: 'Intégré à l\'équipe en charge de la publication et de l\'exploitation des données de modélisation système (MBSE) côté Cloud, à partir des modèles Cameo Systems Modeler.',
      en: 'Part of the team in charge of publishing and operating system-modelling (MBSE) data on the Cloud side, from Cameo Systems Modeler models.',
    },
    points: {
      fr: [
        'Développement des APIs de requêtage de données et de la gestion d\'historique/versioning des modèles côté Cloud (Java).',
        'Conception d\'une architecture générique d\'adapters fédérant les recherches de plusieurs domaines métier derrière une API REST commune.',
        'Intégration de modèles techniques (CATIA Magic, SysML v2) dans une expérience web (JS, iframe, contexts).',
        'Conception et maintenance de tests ODT (PageObject, multi-devices, cloud, Jasmine, KarmaReplay).',
        'Rédaction de spécifications fonctionnelles et cadrage des besoins produit en amont du développement.',
        'Travail transverse à distance avec des équipes QA (Inde) et R&D (Lituanie).',
        'Utilisation quotidienne de Gradle, GitLab (CI) et JIRA.',
        'Intégration et configuration d\'un plugin d\'orchestration IA open source (OpenCode) pour améliorer l\'efficacité des assistants internes.',
      ],
      en: [
        'Development of the data-query APIs and of the model history/versioning management on the Cloud side (Java).',
        'Design of a generic adapter architecture federating searches across several business domains behind one common REST API.',
        'Integration of technical models (CATIA Magic, SysML v2) into a web experience (JS, iframe, contexts).',
        'Design and maintenance of ODT tests (PageObject, multi-device, cloud, Jasmine, KarmaReplay).',
        'Writing of functional specifications and scoping of product needs ahead of development.',
        'Cross-team remote work with QA (India) and R&D (Lithuania) teams.',
        'Daily use of Gradle, GitLab (CI) and JIRA.',
        'Integration and configuration of an open-source AI orchestration plugin (OpenCode) to improve the efficiency of internal assistants.',
      ],
    },
    stack: ['Java', 'JavaScript', 'REST', 'SysML v2', 'Cameo', 'Jasmine', 'Karma', 'Gradle', 'GitLab CI', 'JIRA', 'OpenCode'],
  },
  {
    period: { fr: 'oct. 2022 – oct. 2023', en: 'Oct 2022 – Oct 2023' },
    company: 'Viveris',
    logo: 'viveris.png',
    role: { fr: 'Développeur front-end', en: 'Front-end developer' },
    place: 'Boulogne-Billancourt, Île-de-France, France',
    summary: {
      fr: 'Conception d\'un outil de gestion interne servant aussi de POC Flutter, puis contribution à la plateforme CFA Numia à plus grande échelle.',
      en: 'Design of an internal management tool that also served as a Flutter POC, then contribution to the CFA Numia platform at a larger scale.',
    },
    points: {
      fr: [
        'Développement d\'une application de gestion de congés from scratch (Flutter), utilisée en interne et servant de POC pour évaluer l\'adoption de Flutter au sein de l\'entreprise.',
        'Conception de l\'architecture et contribution UX/UI sur cette application.',
        'Développement de features sur la plateforme CFA Numia (React), application à grande échelle.',
        'Gestion des pipelines GitLab, revues de merge requests.',
        'Suivi projet via JIRA en méthode Agile/Scrum (daily, rétro, planning).',
      ],
      en: [
        'Development of a leave-management application from scratch (Flutter), used internally and serving as a POC to assess Flutter adoption within the company.',
        'Architecture design and UX/UI contribution on this application.',
        'Feature development on the CFA Numia platform (React), a large-scale application.',
        'Management of GitLab pipelines, merge-request reviews.',
        'Project tracking via JIRA using Agile/Scrum (daily, retro, planning).',
      ],
    },
    stack: ['Flutter', 'React', 'GitLab CI', 'JIRA'],
  },
  {
    period: { fr: 'oct. 2021 – sept. 2022', en: 'Oct 2021 – Sept 2022' },
    company: 'BNP Paribas Leasing Solutions',
    logo: 'bnp-leasing.png',
    role: { fr: 'Analyste developpeur', en: 'Developer analyst' },
    place: 'Nanterre, Île-de-France, France',
    summary: {
      fr: 'Développement backend sur la refonte de la gestion des contrats de leasing, en méthodologie Cycle en V.',
      en: 'Backend development on the rebuild of leasing-contract management, using the V-model methodology.',
    },
    points: {
      fr: [
        'Développement d\'une application Java Spring Boot pour la gestion des événements opérationnels liés aux contrats de leasing.',
        'Migration Java et mise en place de tests unitaires JUnit5.',
        'Utilisation de Jenkins pour les tests d\'intégration, journalisation via Log4j2.',
        'Participation au cycle complet jusqu\'à la mise en production, documentation API via Swagger.',
      ],
      en: [
        'Development of a Java Spring Boot application managing operational events linked to leasing contracts.',
        'Java migration and introduction of JUnit5 unit tests.',
        'Use of Jenkins for integration tests, logging via Log4j2.',
        'Participation in the full cycle through to production release, API documentation via Swagger.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'JUnit5', 'Jenkins', 'Log4j2', 'Swagger'],
  },
  {
    period: { fr: 'sept. 2019 – sept. 2021', en: 'Sept 2019 – Sept 2021' },
    company: 'BNP Paribas Personal Finance',
    logo: 'bnp-personal.png',
    role: { fr: 'Administrateur API', en: 'API administrator' },
    place: 'Levallois-Perret, Île-de-France, France',
    summary: {
      fr: 'Déploiement et supervision d\'APIs avec maitrise des outils de monitoring.',
      en: 'Deployment and supervision of APIs with mastery of monitoring tools.',
    },
    points: {
      fr: [
        'Déploiement d\'APIs dans un parc dédié via Axway API Management, avec des bases en sécurité applicative (JWT, OAuth2, OpenID Connect).',
        'Développement d\'un token JWT (PHP).',
        'Analyse et traitement des logs via Splunk (SPL) pour le reporting de trafic API (tableaux, graphiques).',
        'Mise en place d\'un outil de surveillance des logs sur Splunk, avec notification en cas d\'anomalie majeure.',
      ],
      en: [
        'Deployment of APIs on a dedicated estate via Axway API Management, with application-security basics (JWT, OAuth2, OpenID Connect).',
        'Development of a JWT token (PHP).',
        'Log analysis and processing via Splunk (SPL) for API traffic reporting (tables, charts).',
        'Setting up a log-monitoring tool on Splunk, with notification on major anomalies.',
      ],
    },
    stack: ['Axway', 'JWT', 'OAuth2', 'OpenID Connect', 'PHP', 'Splunk'],
  },
  {
    period: { fr: 'sept. 2017 – sept. 2019', en: 'Sept 2017 – Sept 2019' },
    company: 'Veolia',
    logo: 'veolia.svg',
    role: { fr: 'Développeur de solutions d’automatisation C# .NET', en: 'C# .NET automation solutions developer' },
    place: 'Nanterre, Île-de-France, France',
    summary: {
      fr: 'Développeur test/QA sur JASON, application web de refonte de la gestion des déchets spéciaux pour plusieurs entités du groupe (SARP, SARPI, SEVIA), en Cycle en V.',
      en: 'Test/QA developer on JASON, a web application rebuilding special-waste management for several group entities (SARP, SARPI, SEVIA), using the V-model.',
    },
    points: {
      fr: [
        'Conception de cas de test et tests d\'intégration (JIRA).',
        'Développement de l\'automatisation de tests sur l\'application web (C# .NET, framework Selenium).',
      ],
      en: [
        'Design of test cases and integration tests (JIRA).',
        'Development of test automation on the web application (C# .NET, Selenium framework).',
      ],
    },
    stack: ['C# .NET', 'Selenium', 'JIRA'],
  },
];

// Formations du profil LinkedIn (diplômes, établissements et périodes).
export const education: { period: L<string>; school: string; logo?: string; initials?: string; title: L<string> }[] = [
  {
    period: { fr: 'sept. 2022 – sept. 2023', en: 'Sept 2022 – Sept 2023' },
    school: 'EFREI - Grande école du numérique', logo: 'efrei.jpg',
    title: { fr: 'Master 2 - Dev manager full stack, génie informatique', en: 'Master’s (year 2) - Full-stack development management, Computer Engineering' },
  },
  {
    period: { fr: 'sept. 2021 – sept. 2022', en: 'Sept 2021 – Sept 2022' },
    school: 'Ionis-STM', logo: 'ionis-stm.jpg',
    title: { fr: 'Master 2 - EPITA - Analyse de données', en: 'Master’s (year 2) - EPITA - Data Analysis' },
  },
  {
    period: { fr: '2019 – 2021', en: '2019 – 2021' },
    school: 'EFREI - Grande école du numérique', logo: 'efrei.jpg',
    title: { fr: 'Master 1 - Concepteur développeur web et mobile, génie informatique', en: 'Master’s (year 1) - Web and mobile application design and development, Computer Engineering' },
  },
  {
    period: { fr: '2017 – 2019', en: '2017 – 2019' },
    school: 'IMC Alternance', logo: 'imc.png',
    title: { fr: 'BTS SIO SLAM - Développement informatique', en: 'BTS in IT Services (SIO), Software and Business Applications (SLAM)' },
  },
  {
    period: { fr: '2015 – 2017', en: '2015 – 2017' },
    school: 'Lycée Charles de Gaulle, Poissy', initials: 'CDG',
    title: { fr: 'Baccalauréat STI2D SIN - Informatique', en: 'Technological baccalaureate (STI2D), Information and Digital Systems (SIN) - Computer Science' },
  },
];
