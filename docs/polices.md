# Dix polices à essayer sur le portfolio

Ouvrir [`/?fonts=1`](https://romain-pereira.pages.dev/?fonts=1) ou [`/en/?fonts=1`](https://romain-pereira.pages.dev/en/?fonts=1). Le panneau « Police des titres » change les titres du site, pas le texte courant. Le choix reste actif en naviguant, même sans le paramètre. Pour revenir au rendu initial et effacer le choix, sélectionner **Par défaut**.

| Police | Licence | Source / version Fontsource | Pourquoi l’essayer |
| --- | --- | --- | --- |
| Instrument Serif | SIL OFL 1.1 | [Fontsource](https://fontsource.org/fonts/instrument-serif) · 5.3.1 · 400 | Empattements fins, silhouette étroite. Le choix le plus proche de la référence harshitr, pour un contraste éditorial avec Inter. |
| Geist Pixel | SIL OFL 1.1 | [Fontsource](https://fontsource.org/fonts/geist-pixel) · 5.3.1 · 400 | Pixel net qui prolonge le quadrillage du loader. À comparer à petite taille sur les titres de section. |
| Gloria Hallelujah | SIL OFL 1.1 | [Fontsource](https://fontsource.org/fonts/gloria-hallelujah) · 5.3.1 · 400 | Marqueur à la main, plus irrégulier qu’une script classique ; répond bien aux éléments de collage. |
| Archivo Black | SIL OFL 1.1 | [Fontsource](https://fontsource.org/fonts/archivo-black) · 5.3.1 · 400 | Version d’affichage de la piste Archivo : très noire, directe, avec un contraste net par rapport au corps. |
| Caveat | SIL OFL 1.1 | [Fontsource](https://fontsource.org/fonts/caveat) · 5.3.1 · 600 | Écriture cursive rapide, plus légère et resserrée que Gloria. Donne au nom l’allure d’une signature. |
| Bricolage Grotesque | SIL OFL 1.1 | [Fontsource](https://fontsource.org/fonts/bricolage-grotesque) · 5.3.2 · 600 | Grotesque expressive sans sacrifier la lecture des titres longs. Un bon compromis pour le portfolio professionnel. |
| Syne | SIL OFL 1.1 | [Fontsource](https://fontsource.org/fonts/syne) · 5.3.1 · 700 | Contours géométriques et lettres larges ; évoque une identité culturelle plutôt qu’une interface produit. Vérifier les retours à la ligne sur mobile. |
| Unbounded | SIL OFL 1.1 | [Fontsource](https://fontsource.org/fonts/unbounded) · 5.3.1 · 500 | Très large, ronde et techno, mais moins littérale qu’une fonte pixel. À juger en priorité sur le nom et les intitulés courts. |
| Fraunces | SIL OFL 1.1 | [Fontsource](https://fontsource.org/fonts/fraunces) · 5.3.2 · 600 | Empattements généreux au dessin rétro. Plus chaleureuse et plus épaisse qu’Instrument Serif. |
| Bungee | SIL OFL 1.1 | [Fontsource](https://fontsource.org/fonts/bungee) · 5.3.1 · 400 | Lettrage d’enseigne en capitales, la piste la plus radicale. À écarter si les titres longs deviennent trop denses. |

**Premier trio à comparer :** Instrument Serif (éditorial), Bricolage Grotesque (lisibilité) et Geist Pixel (identité technique). JetBrains Mono reste en place pour les annotations du site ; il ne fait pas partie des dix essais.

Les WOFF2 latins FR/EN sont auto-hébergés dans `public/fonts/preview/` avec leur notice `OFL.txt` d’origine. Le sélecteur ne lance aucun téléchargement avant un choix ou le rétablissement d’un choix mémorisé. Le titre de la section Stack utilise déjà Instrument Serif ([#17](https://github.com/Ant3xes/portfolio/issues/17)) : l’accueil charge donc ce fichier indépendamment du sélecteur, sans charger les neuf autres. En cas d’échec de chargement, les titres gardent la dernière police disponible.

Le motif d’ouverture est inspiré de [harshitr.me](https://www.harshitr.me/) ; le plan filaire est dessiné en CSS pour le portfolio, sans réutiliser ses ressources.

## Police de texte (réglage ajouté en retours 3)

Le panneau `?fonts=1` a maintenant deux réglages : **Police des titres** (ci-dessus) et **Police de texte**, qui remplace Inter pour le texte courant (`--font-sans`). Le choix est mémorisé séparément (`portfolio-text-font`) ; **Par défaut** rétablit Inter. Quatre candidates, toutes SIL OFL 1.1, variables (graisses 100–900), WOFF2 latin auto-hébergés dans `public/fonts/text/` avec leur `OFL.txt` (source : Fontsource, jsDelivr) :

| Police | Source / version Fontsource | Pourquoi l’essayer |
| --- | --- | --- |
| DM Sans | [Fontsource](https://fontsource.org/fonts/dm-sans) | Géométrique, ronde et chaleureuse ; proche d’Inter en lisibilité, avec plus de caractère. Va avec Instrument Serif et Bricolage Grotesque. |
| Source Serif 4 | [Fontsource](https://fontsource.org/fonts/source-serif-4) | Empattements de lecture pour le texte courant : accentue le côté éditorial avec des titres serif ou pixel. |
| IBM Plex Sans | [Fontsource](https://fontsource.org/fonts/ibm-plex-sans) | Grotesque technique, proche de JetBrains Mono utilisé pour les annotations ; cohérent avec l’univers développeur. |
| Public Sans | [Fontsource](https://fontsource.org/fonts/public-sans) | Neutre et très lisible, le choix le plus sobre, à l’opposé des titres expressifs. |

**Premier duo à comparer :** DM Sans (si les titres restent sans empattements) ou Source Serif 4 (si les titres sont en Geist Pixel ou Archivo Black). Aucun téléchargement n’a lieu avant un choix ou le rétablissement d’un choix mémorisé.
