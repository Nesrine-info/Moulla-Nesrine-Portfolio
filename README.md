# Portfolio Web — Nesrine Moulla

Site portfolio personnel réalisé dans le cadre du cours **Introduction à la programmation web client** (Collège La Cité).

## Liens du projet
- **Site en ligne (GitHub Pages) :** [https://nesrine-info.github.io/Moulla-Nesrine-Portfolio/](https://nesrine-info.github.io/Moulla-Nesrine-Portfolio/)
- **Dépôt GitHub :** https://github.com/Nesrine-info/Moulla-Nesrine-Portfolio

## Ouvrir le projet en local
1. Cloner le dépôt :
   ```bash
   git clone https://github.com/Nesrine-info/Moulla-Nesrine-Portfolio.git
   ```
2. Ouvrir le dossier `Moulla-Nesrine-Portfolio` dans Visual Studio Code et lancer `index.html` dans un navigateur (ou via l'extension Live Server).

## Sections du portfolio
- **Accueil** : présentation rapide avec illustration et appels à l'action vers les projets et le contact
- **À propos** : parcours en programmation informatique et objectifs professionnels
- **Compétences** : grille responsive de 6 savoir-faire techniques
- **Projets** : réalisations générées dynamiquement depuis un tableau d'objets JavaScript avec filtre par catégorie
- **Contact** : lien courriel direct (`mailto:`) et formulaire validé côté client sans rechargement

## Fonctionnalités et bonus implémentés
- Menu mobile accessible (`aria-expanded`) sous 768 px
- Filtrage interactif des projets par catégorie (`Tous`, `JavaScript`, `HTML/CSS`, `Application`)
- Validation côté client du formulaire de contact avec messages d'état dynamiques dans le DOM
