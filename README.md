# portfolio

Site personnel de Romain Pereira : romain-pereira.fr (Astro, Cloudflare Pages).

## Build local et déploiement

```sh
PORTFOLIO_BIRTHDATE=$(cat ~/.hermes/secrets/portfolio-birthdate) npm run build
```

La variable attend une date au format `AAAA-MM-JJ`. Seul l’âge calculé à la date du build (heure de Paris) est publié ; sans variable valide, il n’est pas affiché. Garder la date hors du dépôt. Pour un déploiement manuel sur Cloudflare Pages, utiliser le `dist/` généré par cette commande.

## Contenu et données

- Projets : `src/data/projects.ts` ; expérience : `src/data/experience.ts` ; stack : `src/data/stack.ts` ; textes de sections FR/EN : `src/data/copy.ts`.
- Frise des consoles : `src/data/consoles.ts` (un seul fichier, années à corriger ici).
- Chiffres YouTube Low Record : `python3 scripts/fetch-youtube-stats.py` écrit `src/data/low-record-stats.json` (relevé daté) et la miniature locale. Le jeton OAuth reste hors du dépôt (`YT_TOKEN`).
- Heatmap GitHub : relevée au build (`src/data/github.ts`). `GITHUB_TOKEN` (variable d'environnement, jamais commité) → API GraphQL, contributions privées comprises ; sans jeton → API publique ; sinon message de repli.
