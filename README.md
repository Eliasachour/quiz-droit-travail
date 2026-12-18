# Quiz droit du travail

Quiz de révision pour le module de droit du travail (MBA 2, IS-DBA). Une fiche par onglet, des questions du plus simple au plus dur, une explication après chaque réponse.

**En ligne :** https://eliasachour.github.io/quiz-droit-travail/

## Contenu

| Fiche | État |
|---|---|
| 1 · Hiérarchie des normes et sources | 62 questions, 4 niveaux |
| 2 · Recrutement | 53 questions, 4 niveaux |
| 3 · Durée du travail | 62 questions, 4 niveaux |
| 4 · Pouvoir disciplinaire | 51 questions, 4 niveaux |

## Fichiers

- `index.html` : page, styles et structure
- `app.js` : logique du quiz (types de questions, score, progression, bilan)
- `fiche1.js` à `fiche4.js` : les questions de chaque fiche

Pas de build, pas de dépendance : c'est du HTML, du CSS et du JavaScript statiques. Pour tester en local, ouvre `index.html` dans un navigateur.

## Ajouter une fiche

1. Crée `fiche5.js` sur le modèle de `fiche1.js` (`window.FICHES.f5 = { title, levels, questions }`).
2. Ajoute `<script src="fiche5.js"></script>` dans `index.html`, avant `app.js`.
3. Ajoute l'onglet dans la liste `TABS` en haut de `app.js`.

## Publier sur GitHub Pages

Settings → Pages → Source : **Deploy from a branch** → branche `main`, dossier `/ (root)` → Save.

La progression est enregistrée dans le navigateur (localStorage), sur l'appareil utilisé.

Sources : fiches « Ce qu’il faut retenir M2 » et support « Séquence 1 : les sources du droit et leur articulation » (Y. Piot, YPiotForm / IS-DBA).
