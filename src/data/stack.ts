import type { Lang } from '../i18n/ui';

export interface Tech { icon?: string; color: string }

// Couleur officielle de marque (Simple Icons / chartes) ; `icon` absent = puce sans logo.
// Logos : Simple Icons (CC0) et Devicon (MIT), fichiers dans public/media/stack.
export const techs: Record<string, Tech> = {
  TypeScript: { icon: 'typescript', color: '#3178C6' },
  JavaScript: { icon: 'javascript', color: '#F7DF1E' },
  React: { icon: 'react', color: '#61DAFB' },
  'Next.js': { icon: 'nextdotjs', color: '#000000' },
  Astro: { icon: 'astro', color: '#BC52EE' },
  'Tailwind CSS': { icon: 'tailwindcss', color: '#06B6D4' },
  Flutter: { icon: 'flutter', color: '#02569B' },
  Java: { icon: 'java', color: '#ED8B00' },
  'Spring Boot': { icon: 'springboot', color: '#6DB33F' },
  Python: { icon: 'python', color: '#3776AB' },
  Flask: { icon: 'flask', color: '#3BABC3' },
  PHP: { icon: 'php', color: '#777BB4' },
  WordPress: { icon: 'wordpress', color: '#21759B' },
  'C# .NET': { icon: 'dotnet', color: '#512BD4' },
  'API REST': { icon: 'api', color: '#009688' },
  REST: { icon: 'api', color: '#009688' },
  PostgreSQL: { icon: 'postgresql', color: '#4169E1' },
  Docker: { icon: 'docker', color: '#2496ED' },
  'GitLab CI': { icon: 'gitlab', color: '#FC6D26' },
  Jenkins: { icon: 'jenkins', color: '#D24939' },
  'GitHub Actions': { icon: 'githubactions', color: '#2088FF' },
  Splunk: { icon: 'splunk', color: '#000000' },
  Playwright: { icon: 'playwright', color: '#2EAD33' },
  Vitest: { icon: 'vitest', color: '#6E9F18' },
  JUnit5: { icon: 'junit5', color: '#25A162' },
  Jasmine: { icon: 'jasmine', color: '#8A4182' },
  Selenium: { icon: 'selenium', color: '#43B02A' },
  Git: { icon: 'git', color: '#F05032' },
  GitHub: { icon: 'github', color: '#181717' },
  GitLab: { icon: 'gitlab', color: '#FC6D26' },
  JIRA: { icon: 'jira', color: '#0052CC' },
  Postman: { icon: 'postman', color: '#FF6C37' },
  'Hermes Agent': { icon: 'hermesagent', color: '#F5B041' },
  'Claude Code': { icon: 'claude', color: '#D97757' },
  Codex: { icon: 'codex', color: '#10A37F' },
  Cursor: { icon: 'cursor', color: '#000000' },
  Obsidian: { icon: 'obsidian', color: '#7C3AED' },
  Notion: { icon: 'notion', color: '#000000' },
  Supabase: { icon: 'supabase', color: '#3FCF8E' },
  Vercel: { icon: 'vercel', color: '#000000' },
  Cloudflare: { icon: 'cloudflare', color: '#F38020' },
  // Ajouts pour Projets et Expériences.
  Gradle: { icon: 'gradle', color: '#02303A' },
  Karma: { icon: 'karma', color: '#409B83' },
  OpenCode: { icon: 'opencode', color: '#211E1E' },
  Swagger: { icon: 'swagger', color: '#85EA2D' },
  JWT: { icon: 'jsonwebtokens', color: '#000000' },
  'OpenID Connect': { icon: 'openid', color: '#F78C40' },
  SCSS: { icon: 'sass', color: '#CC6699' },
  Zod: { icon: 'zod', color: '#408AFF' },
  SQLite: { icon: 'sqlite', color: '#003B57' },
  YAML: { icon: 'yaml', color: '#CB171E' },
  // Sans logo disponible : puce colorée seule.
  Cameo: { color: '#005386' },
  'SysML v2': { color: '#005386' },
  Log4j2: { color: '#D22128' },
  Axway: { color: '#00A0DF' },
  OAuth2: { color: '#EB5424' },
  Recharts: { color: '#8884D8' },
  'Tesseract OCR': { color: '#3F6FAD' },
  pdfplumber: { color: '#4B8BBE' },
};

export function tech(name: string): Tech {
  const t = techs[name];
  if (!t) throw new Error(`Techno inconnue : « ${name} » (à ajouter dans src/data/stack.ts)`);
  return t;
}

// Sources : CV, export LinkedIn, dépôts publics et projets du portfolio.
export const stackGroups: { id: string; label: Record<Lang, string>; items: string[] }[] = [
  { id: 'front', label: { fr: 'Front-end', en: 'Front-end' }, items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Astro', 'Tailwind CSS', 'Flutter'] },
  { id: 'back', label: { fr: 'Back-end', en: 'Back-end' }, items: ['Java', 'Spring Boot', 'Python', 'Flask', 'PHP', 'WordPress', 'C# .NET', 'API REST'] },
  { id: 'data', label: { fr: 'Données et infra', en: 'Data and infra' }, items: ['PostgreSQL', 'Docker', 'GitLab CI', 'Jenkins', 'GitHub Actions', 'Splunk'] },
  { id: 'tests', label: { fr: 'Tests', en: 'Testing' }, items: ['Playwright', 'Vitest', 'JUnit5', 'Jasmine', 'Selenium'] },
  { id: 'tools', label: { fr: 'Outils', en: 'Tools' }, items: ['Git', 'GitHub', 'GitLab', 'JIRA', 'Postman'] },
  { id: 'workflow', label: { fr: 'Outils IA & workflow', en: 'AI & workflow tools' }, items: ['Hermes Agent', 'Claude Code', 'Codex', 'Cursor', 'Obsidian', 'Notion', 'Supabase', 'Vercel', 'Cloudflare'] },
];
