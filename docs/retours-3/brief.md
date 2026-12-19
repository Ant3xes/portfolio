# Retours 3 — brief

Source verbatim : `docs/retours-3/source.md` (copie de l'Inbox Obsidian « Retours portfiolio 3 », 19/12/2026 16:40).
Grill du 19/12/2026. Remplace les points contraires des rondes précédentes.

## Décidé

### Général
- Photo de profil (Intro) : l'alternance photo ↔ photo DJ devient automatique (plus de clic nécessaire), avec une animation de transition plus soignée ; la photo DJ est recadrée plus serré (zoom). Respecter `prefers-reduced-motion` (pas d'alternance animée).
- Choix de police : ajouter un réglage « police de texte » en plus de la police de titres. Faire une courte recherche des polices de texte qui vont avec le site (cf. `docs/polices.md`), 3 à 5 choix, licence libre (OFL).
- Chien (Vicky) : se balade sur une zone plus large de la page ; au clic, s'arrête et joue quelques animations.
- Animation de chargement : se déclenche à chaque rechargement ET à chaque changement de langue ; chaque rechargement remonte en haut de page ; animation ralentie.

### Barre de menu
- Bouton jour/nuit : animation plus lente, pause au milieu, et un petit bonhomme en pixel art qui vient tirer (sur une corde/levier) pour basculer.

### Intro
- Supprimer le bloc « En bref » ; son contenu passe sous le nom, à côté de « développeur ».
- Texte d'intro réécrit : qui je suis côté expérience pro, ce que je propose comme services, mes domaines de compétence en général, sans lister de langages. Référence de ton : https://www.harshitr.me/. Faits tirés uniquement des sources (skill romain-personal-context, `src/data/experience.ts`) ; texte EN dérivé, à valider.

### Offre
- On garde les 2 prestations actuelles (projet au forfait, mission en régie). Pas de prix affichés.
- Retirer « PME » : les deux prestations sont ouvertes à tous types de clients.
- Pour chaque prestation : 3 ou 4 lignes « ce que tu obtiens » + un projet du portfolio en exemple (lien vers sa fiche).
- Un bandeau commun de modalités (télétravail ou Île-de-France, disponibilité, démarrage) avec un bouton vers Contact.
- Une frise « comment je travaille » en 4 étapes : appel, devis ou cadrage, livraisons régulières, mise en ligne et suivi.

### Contact
- Supprimer la marge sous les différents contacts.

### Projets
- Toute la carte projet est cliquable vers la fiche détail.

### Expérience
- Chaque expérience est fermée par défaut.

### Activité GitHub
- La heatmap suit les jours (données à jour au jour de la visite, pas figées au build).

### Low Record
- Remplacer `low-record-pogo-samplifire-thumb.webp` par la photo `moi_micro_low_record.jpg` (dossier Photos du Mac : `~/Dev/Projets_persos/Portfolio/Photos/`).
- Supprimer « et les publie chaque semaine ».

### Passions
- Supprimer la phrase « Ce que je fais quand je ne code pas. »
- Supprimer la partie films.
- Classement par licence : Pokémon puis Star Wars, en deux cartes côte à côte ; puis les consoles sur une seule ligne qui défile horizontalement (fin de la grille sur 2 lignes).
- Sport : un petit kart en pixel art à la place d'une photo, en attendant une vraie photo de karting.
- Déplacer la partie « En voyage » (polaroïds) sous la carte de la section Voyages.

### Musique
- Extrait de 30 s (aperçus Apple/iTunes) au survol des vinyles, dès que le visiteur a cliqué une fois sur la page. Avant ce premier clic : le vinyle tourne au survol avec une mention « clique pour écouter », et un clic lance le son. Au toucher sur téléphone.

### Voyages
- Ne garder que la carte, améliorée, avec un fond de carte plus sympa.
- Supprimer « quelques souvenirs » et la liste sous la carte.
- Survol d'un point = photos du lieu. Photos déjà importées rattachées à leur lieu ; un lieu sans photo affiche son nom et sa date.
- Compléter avec la photothèque du Mac (app Photos, quasi tout est sur iCloud) : recherche par lieu et date de chaque voyage, planche de 2 ou 3 candidates par voyage dans un dossier ; Romain valide avant toute mise en ligne.

### Contour (décor)
- Ajouter des éléments pour remplir davantage.
- Accentuer l'animation de flottement de chaque élément.
- Supprimer le dessin en haut à droite, le dessin Pikachu et l'avion.
- Nouveaux dessins liés aux passions possibles : trouvés en ligne, passés en noir et blanc, cohérents avec le reste.

## Proposé, accepté par le go de Romain (19/12)
- Activité GitHub : appel côté navigateur à l'API publique des contributions avec repli sur les données du build, plutôt qu'un rebuild quotidien.
- Fond de carte Voyages : style au choix de l'implémenteur, cohérent avec le décor noir et blanc dessiné.
- Dessins du décor : seulement des dessins sous licence libre (domaine public / CC0), crédités dans `docs/credits.md`.
- Bandeau modalités : texte de disponibilité à faire valider par Romain (aucune date de disponibilité dans les sources).

## Hors périmètre
- Photo de karting réelle (en attente de Romain).
- Prix / TJM.

## Vérification
`npm run check && npm run build`, captures FR/EN, clair/sombre, 1440 et 390 px, relecture visuelle de chaque point ci-dessus.
