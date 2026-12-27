# Laboratoire Informatique Mobile
Site statique (HTML, CSS, JavaScript). Ouvrir `index.html` pour le consulter. Sans Internet, les polices système remplacent Manrope et Inter.

## Publication sur GitHub Pages
1. Créer un dépôt public sur GitHub.
2. Y téléverser **le contenu** de ce dossier (`index.html` à la racine).
3. Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
4. Après quelques minutes, l’adresse du site s’affiche sur la même page.
5. Dans `index.html`, remplacer `og:image` par l’URL complète de `assets/images/partage.jpg` et ajouter `og:url`.

## Modifier
Textes : `index.html`. Couleurs : début de `assets/css/style.css`.

## À vérifier avant diffusion
- Droit d’utiliser la photo du chariot (image d’un produit commercial).
- Cohérence avec le dossier PDF (20 à 25 portables, 25 souris).

## Langues
Français par défaut, anglais et arabe par les boutons (liens directs : `?lang=en`, `?lang=ar`).
Si vous modifiez un texte français dans `index.html`, modifiez la même phrase dans `assets/js/i18n.js`, sinon sa traduction ne s’affichera plus.
