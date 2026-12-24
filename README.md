# Site internet Rapide BTP

Site de RAPIDE BTP SARL — bureau d'études et de conception de bâtiments, Cocody Riviera Jardin, Abidjan.
Publié par GitHub Pages : https://rapidebtp.github.io

## Structure

| Fichier / dossier | Rôle |
|---|---|
| `index.html` | Tout le site : contenu, styles (`<style>`) et scripts (simulateur, carrousel, vidéos, formulaires WhatsApp). |
| `js/estimation-devis.js` | Estimateur public du devis gros œuvre (coefficients seulement, aucun prix de revient). |
| `fetes/` | Décorations et bandeau des fêtes (`fetes.css`, `fetes.js`). Désactivables avec `?fete=off`. |
| `vendor/fa/` | Icônes Font Awesome 6.5.1 réduites aux icônes du site (polices woff2 + CSS). |
| `images/` | Photos, logos, affiches et vidéos (déjà compressés pour le web). |
| `docs/` | Documents téléchargeables (tribune en PDF). |
| `404.html`, `robots.txt`, `sitemap.xml` | Page d'erreur et fichiers pour les moteurs de recherche. |

## Réglages courants

- **Numéro WhatsApp, prix au m², réseaux sociaux** : en haut du bloc `<script>` de `index.html`, section « RÉGLAGES ».
- **Devis gros œuvre instantané** : interrupteur `window.DEVIS_INSTANTANE` dans le `<head>` de `index.html`
  (`false` = annonce « Bientôt disponible », `true` = calculateur et paiement). Le serveur de devis est dans le dépôt privé `rapidebtp-devis-serveur`.

## Ajouter une icône

Les icônes sont un sous-ensemble de Font Awesome. Une nouvelle icône (`fa-solid fa-…`) doit être ajoutée au
sous-ensemble (`vendor/fa/`), sinon elle ne s'affiche pas : régénérer avec l'outil `fontawesome-subset`.

## Ajouter une image ou une vidéo

- Images : JPEG de 1 400 px de large au plus, compressé (qualité 80) ; indiquer `width`, `height` et `loading="lazy"` dans la balise.
- Vidéos : MP4 H.264, 1 280 px de haut au plus, option `+faststart`.
