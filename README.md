# Carnet d'ingénieur — Fiches méthodologiques

Site web statique composé de fiches méthodologiques présentées sous forme de fiches bristol (`#F6F3EC`, grille discrète, bordures nettes et accent `#D95D39`), conçu en HTML5, CSS3 et JavaScript vanilla.

## Accès au site

- **En ligne (GitHub Pages) :** `https://lennyck971.github.io/bibliotheque-fiches-methodo/`
- **En local :** ouvrir directement `index.html` dans un navigateur web (aucune installation ni serveur requis).

## Fonctionnalités

- **6 fiches méthodologiques** avec ouverture dans des fenêtres modales (dont le Pomodoro et le planning).
- **Jauge de progression liquide** animée indiquant le nombre de fiches consultées, accompagnée d'un bouton de réinitialisation.
- **Sauvegarde locale** de la progression dans le navigateur via `localStorage` (sans cookie ni collecte de données).
- **Mise en page responsive** adaptée aux écrans mobiles et de bureau, incluant une fenêtre de mentions légales.

## Structure du projet

```text
├── index.html   # Structure des fiches, modales et mentions légales
├── style.css    # Mise en page carnet d'ingénieur, grille, jauge et responsive
├── app.js       # Gestion des modales, de la progression locale et de la réinitialisation
└── README.md    # Documentation du dépôt
