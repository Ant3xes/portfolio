# Polices du portfolio

**Titres : Syne (700). Texte courant : Space Grotesk (variable 300–700).** Choix de Romain, SIL OFL 1.1, WOFF2 latins auto-hébergés, déclarés dans `src/styles/global.css` et préchargés dans `Base.astro`. La classe Tailwind `font-serif` et la variable `--font-serif` gardent leur nom mais désignent la police des titres (et des chiffres Low Record). La police mono (JetBrains Mono) n'a pas changé.

## Sélecteur caché

Ouvrir [`/?fonts=1`](https://romain-pereira.pages.dev/?fonts=1) ou [`/en/?fonts=1`](https://romain-pereira.pages.dev/en/?fonts=1). Le choix reste actif en naviguant ; **Par défaut** l'efface (Syne et Space Grotesk). Aucune police alternative n'est téléchargée avant un choix ou le rétablissement d'un choix mémorisé ; un ancien choix qui n'est plus dans la liste est ignoré. Tous les WOFF2 latins sont auto-hébergés avec leur `OFL.txt` (jsDelivr / Fontsource).

### Police des titres (`public/fonts/preview/`)

| Police | Poids | Esprit |
| --- | --- | --- |
| Syne | 700 | Défaut. Géométrique, lettres larges. |
| Instrument Serif | 400 | Ancien défaut. Serif éditoriale fine et étroite. |
| DM Serif Display | 400 | Serif d’affichage à fort contraste. |
| Gloock | 400 | Serif à contraste marqué, très éditoriale. |
| Young Serif | 400 | Serif chaleureuse, plus ronde. |
| Familjen Grotesk | 600 | Grotesque large. |

Les huit autres polices d’essai (Geist Pixel, Gloria Hallelujah, Archivo Black, Caveat, Bricolage Grotesque, Unbounded, Fraunces, Bungee) ont été retirées.

### Police de texte (`public/fonts/text/`, variables)

Space Grotesk (défaut), Inter (ancien défaut), DM Sans, Source Serif 4, IBM Plex Sans, Public Sans, Bricolage Grotesque, Plus Jakarta Sans, Figtree, Nunito, Outfit.

## Glitch de la photo de profil

La photo alterne toutes les ~6,5 s avec la photo DJ ; un clic déclenche la même transition. Le glitch (650 ms, canvas) reprend la trame de l’avatar de [swamiabhishek45.online](https://swamiabhishek45.online/) : tremblement, lignes colorées (teinte aléatoire parmi trois), bande de la nouvelle photo qui balaie le cadre avec un filet lumineux, extinction des lignes. Avec `prefers-reduced-motion: reduce`, il n’y a ni alternance automatique ni glitch : le clic bascule d’une photo à l’autre sans animation. Captures : `docs/retours-4/52/`.
