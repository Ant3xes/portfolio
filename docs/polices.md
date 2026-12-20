# Polices du portfolio

**Titres : Instrument Serif par défaut** (SIL OFL 1.1, Fontsource 5.3.1, 400), déclarée dans `src/styles/global.css` (`--font-serif`, `.section-title`, classe Tailwind `font-serif`) et préchargée dans `Base.astro`. Elle remplace Georgia, qui ne sert plus que de repli.

## Sélecteur de test

Ouvrir [`/?fonts=1`](https://romain-pereira.pages.dev/?fonts=1) ou [`/en/?fonts=1`](https://romain-pereira.pages.dev/en/?fonts=1). Le choix reste actif en naviguant ; **Par défaut** efface le choix. Aucun téléchargement avant un choix ou le rétablissement d’un choix mémorisé. Tous les WOFF2 latins sont auto-hébergés avec leur `OFL.txt` (jsDelivr / Fontsource).

### Police des titres (`public/fonts/preview/`)

| Police | Poids | Esprit |
| --- | --- | --- |
| Instrument Serif | 400 | Défaut. Serif éditoriale fine et étroite. |
| Syne | 700 | 2e choix. Géométrique, lettres larges. |
| DM Serif Display | 400 | Serif d’affichage à fort contraste. |
| Gloock | 400 | Serif à contraste marqué, très éditoriale. |
| Young Serif | 400 | Serif chaleureuse, plus ronde. |
| Familjen Grotesk | 600 | Grotesque large. |

Les huit autres polices d’essai (Geist Pixel, Gloria Hallelujah, Archivo Black, Caveat, Bricolage Grotesque, Unbounded, Fraunces, Bungee) ont été retirées.

### Police de texte (`public/fonts/text/`, variables 100–900)

Inter (défaut), DM Sans, Source Serif 4, IBM Plex Sans, Public Sans, puis six ajouts : **Bricolage Grotesque**, **Plus Jakarta Sans**, **Space Grotesk**, **Figtree**, **Nunito**, **Outfit**.

## Glitch de la photo de profil

La photo alterne toutes les ~6,5 s avec la photo DJ ; un clic déclenche la même transition. Le glitch (650 ms, canvas) reprend la trame de l’avatar de [swamiabhishek45.online](https://swamiabhishek45.online/) : tremblement, lignes colorées (teinte aléatoire parmi trois), bande de la nouvelle photo qui balaie le cadre avec un filet lumineux, extinction des lignes. Avec `prefers-reduced-motion: reduce`, il n’y a ni alternance automatique ni glitch : le clic bascule d’une photo à l’autre sans animation. Captures : `docs/retours-4/52/`.
