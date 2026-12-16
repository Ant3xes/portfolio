# portfolio

Site personnel de Romain Pereira : romain-pereira.fr (Astro, Cloudflare Pages).

## Contenu et données

- Projets : `src/data/projects.ts` ; expérience : `src/data/experience.ts` ; stack : `src/data/stack.ts` ; textes de sections FR/EN : `src/data/copy.ts`.
- Frise des consoles : `src/data/consoles.ts` (un seul fichier, années à corriger ici).
- Chiffres YouTube Low Record : `python3 scripts/fetch-youtube-stats.py` écrit `src/data/low-record-stats.json` (relevé daté) et la miniature locale. Le jeton OAuth reste hors du dépôt (`YT_TOKEN`).
- Heatmap GitHub : relevée au build (`src/data/github.ts`). `GITHUB_TOKEN` (variable d'environnement, jamais commité) → API GraphQL, contributions privées comprises ; sans jeton → API publique ; sinon message de repli.
