# portfolio

Site personnel statique FR/EN (Astro, React, Tailwind 4), publié sur romain-pereira.fr. **Ce dépôt est public** : ni secret, ni date de naissance, ni information privée dans le code, les captures ou les commits.

## Commandes

- `npm install`, puis `npm run dev`.
- Vérifier : `npm run check`, `npm run build` et `node --test tests/*.test.mjs` (il n'y a pas de script `npm test`).
- Le build lit deux variables facultatives, `PORTFOLIO_BIRTHDATE` et `GITHUB_TOKEN`. Leur effet et leur repli sont décrits dans `README.md`.

## Où modifier quoi

- Textes FR/EN : `src/i18n/ui.ts` et `src/data/copy.ts`. Toute modification se fait dans les deux langues.
- Pages : le français est à la racine de `src/pages/`, l'anglais dans `src/pages/en/`. Une page ajoutée d'un côté a son équivalent de l'autre (`projets/` ↔ `en/projects/`).
- Contenus : un fichier par sujet dans `src/data/` (projets, expérience, stack, voyages, consoles).
- `src/data/low-record-stats.json` est écrit par `scripts/fetch-youtube-stats.py` : relancer le script plutôt que le modifier à la main.

## Pièges

- Photos : passer par `scripts/optimize-media.py`, qui convertit en WebP et retire les métadonnées (GPS, EXIF).
- CV public : `scripts/make-public-cv.py` le dérive du CV d'origine, qui reste hors du dépôt.
- Média, icône ou police ajouté : noter sa source et sa licence dans `docs/credits.md` ou `docs/polices.md`.
- Animations : respecter `prefers-reduced-motion`.
