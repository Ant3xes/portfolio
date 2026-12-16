import type { Lang } from '../i18n/ui';

// Sources : CV, export LinkedIn, dépôts publics (pdf-to-csv, budget_web_app) et projet La Cotriade.
export const stackGroups: { id: string; label: Record<Lang, string>; items: string[] }[] = [
  { id: 'front', label: { fr: 'Front-end', en: 'Front-end' }, items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Astro', 'Tailwind CSS', 'Flutter'] },
  { id: 'back', label: { fr: 'Back-end', en: 'Back-end' }, items: ['Java', 'Spring Boot', 'Python', 'Flask', 'PHP', 'WordPress', 'C# .NET', 'API REST'] },
  { id: 'data', label: { fr: 'Données et infra', en: 'Data and infra' }, items: ['Supabase', 'PostgreSQL', 'Docker', 'Vercel', 'GitLab CI', 'Jenkins', 'GitHub Actions', 'Splunk'] },
  { id: 'tests', label: { fr: 'Tests', en: 'Testing' }, items: ['Playwright', 'Vitest', 'JUnit5', 'Jasmine', 'Selenium'] },
  { id: 'tools', label: { fr: 'Outils', en: 'Tools' }, items: ['Git', 'GitHub', 'GitLab', 'JIRA', 'Notion', 'Postman', 'Agents IA de code'] },
];
