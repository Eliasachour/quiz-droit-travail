# Quiz droit du travail

Quiz de révision pour le module de droit du travail (MBA 2, IS-DBA). Une fiche par onglet, des questions du plus simple au plus dur, une explication après chaque réponse.

**En ligne :** https://eliasachour.github.io/quiz-droit-travail/

## Contenu

| Fiche | État |
|---|---|
| 1 · Hiérarchie des normes et sources | 62 questions, 4 niveaux |
| 2 · Recrutement | à venir |
| 3 · Durée du travail | à venir |
| 4 · Pouvoir disciplinaire | à venir |

## Fichiers

- `index.html` : page, styles et structure
- `app.js` : logique du quiz (types de questions, score, progression, bilan)
- `fiche1.js` : les questions de la fiche 1

Pas de build, pas de dépendance : c'est du HTML, du CSS et du JavaScript statiques. Pour tester en local, ouvre `index.html` dans un navigateur.

## Ajouter une fiche

1. Crée `fiche2.js` sur le modèle de `fiche1.js` (`window.FICHES.f2 = { title, levels, questions }`).
2. Ajoute `<script src="fiche2.js"></script>` dans `index.html`, avant `app.js`.
3. L'onglet correspondant s'ouvre tout seul.

## Publier sur GitHub Pages

Settings → Pages → Source : **Deploy from a branch** → branche `main`, dossier `/ (root)` → Save.

La progression est enregistrée dans le navigateur (localStorage), sur l'appareil utilisé.

Sources : fiches express et support « Séquence 1 : les sources du droit et leur articulation » (Y. Piot, YPiotForm / IS-DBA).
