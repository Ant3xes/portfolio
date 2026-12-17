import type { Lang } from '../i18n/ui';

// Sources : CV, export LinkedIn, dépôts publics et projets du portfolio.
export const stackGroups: { id: string; label: Record<Lang, string>; items: [name: string, icon: string][] }[] = [
  { id: 'front', label: { fr: 'Front-end', en: 'Front-end' }, items: [
    ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['React', 'react'], ['Next.js', 'nextdotjs'],
    ['Astro', 'astro'], ['Tailwind CSS', 'tailwindcss'], ['Flutter', 'flutter'],
  ] },
  { id: 'back', label: { fr: 'Back-end', en: 'Back-end' }, items: [
    ['Java', 'java'], ['Spring Boot', 'springboot'], ['Python', 'python'], ['Flask', 'flask'], ['PHP', 'php'],
    ['WordPress', 'wordpress'], ['C# .NET', 'dotnet'], ['API REST', 'api'],
  ] },
  { id: 'data', label: { fr: 'Données et infra', en: 'Data and infra' }, items: [
    ['PostgreSQL', 'postgresql'], ['Docker', 'docker'], ['GitLab CI', 'gitlab'], ['Jenkins', 'jenkins'],
    ['GitHub Actions', 'githubactions'], ['Splunk', 'splunk'],
  ] },
  { id: 'tests', label: { fr: 'Tests', en: 'Testing' }, items: [
    ['Playwright', 'playwright'], ['Vitest', 'vitest'], ['JUnit5', 'junit5'], ['Jasmine', 'jasmine'], ['Selenium', 'selenium'],
  ] },
  { id: 'tools', label: { fr: 'Outils', en: 'Tools' }, items: [
    ['Git', 'git'], ['GitHub', 'github'], ['GitLab', 'gitlab'], ['JIRA', 'jira'], ['Postman', 'postman'],
  ] },
  { id: 'workflow', label: { fr: 'Outils IA & workflow', en: 'AI & workflow tools' }, items: [
    ['Hermes Agent', 'hermesagent'], ['Claude Code', 'claude'], ['Codex', 'codex'], ['Cursor', 'cursor'],
    ['Obsidian', 'obsidian'], ['Notion', 'notion'], ['Supabase', 'supabase'], ['Vercel', 'vercel'], ['Cloudflare', 'cloudflare'],
  ] },
];
