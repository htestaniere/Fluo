# Fluo

*Écrire un article scientifique en anglais, au surligneur.*

Outil web pour rédiger un article scientifique en anglais quand on est francophone. Il n'y a rien à installer, il fonctionne hors ligne une fois chargé, et ton texte ne quitte jamais ton navigateur (sauf si tu actives LanguageTool, voir plus bas).

## Onglets

| Onglet | Ce qu'il fait |
|---|---|
| **Vérifier mon texte** | Surligne dans ton texte ou ta source LaTeX les faux amis, les incohérences (acronymes, termes, glossaire), les répétitions rapprochées, le style et les phrases de plus de 30 mots. Un clic applique une suggestion, et Ctrl+Z annule. |
| **Article (.tex)** | Vérifie le fichier `.tex` dans son ensemble : `\ref` vers une étiquette inexistante, figures ou tableaux jamais cités ou cités dans le désordre, équations étiquetées mais jamais citées, longueur du résumé, nombre de mots, de phrases longues et de citations par section. |
| **Phrases types** | Environ 190 tournures classées par partie de l'article, avec recherche, favoris et insertion dans le texte (le « … » est sélectionné pour être tapé par-dessus). |
| **Lexique FR → EN** | Environ 140 termes techniques : automatique, modélisation, véhicule, hydraulique, essais, maths, vie de labo. |
| **Mots & connecteurs** | Alternatives aux mots trop répétés, avec leurs nuances, et connecteurs logiques. |
| **Faux amis** | Tableau de référence et rappels de style. |
| **Résumé** | Assistant en cinq phrases avec compteur de mots. |
| **Nuancer** | Échelle de certitude, de *It is conceivable that* à *This result proves that*. |
| **Reviewers** | Découpe un rapport de reviewer en commentaires et assemble la lettre de réponse (texte ou LaTeX). |
| **Checklist** | Points à vérifier avant la soumission. |

### Dans le vérificateur

- **Mes règles** : ajoute les corrections de tes relecteurs, une par ligne, sous la forme `faute => correction, correction # explication`. Elles seront signalées dans tous tes textes.
- **Glossaire** : `terme choisi: variante, variante`. Chaque variante est signalée.
- **Tes erreurs fréquentes** : chaque correction acceptée est comptée, pour repérer tes erreurs récurrentes.
- **Raccourcis** : Alt+↓ et Alt+↑ pour passer d'une remarque à l'autre, Alt+Entrée pour appliquer la première suggestion.
- **Ouvrir un .tex** et **Télécharger** : pour travailler directement sur un fichier. Le bouton Télécharger n'apparaît que sur la version publiée.
- **Grammaire (LanguageTool)**, optionnel : envoie le texte au service en ligne [LanguageTool](https://languagetool.org) pour repérer les articles, prépositions et accords. L'outil te demande ton accord avant chaque envoi, sauf si tu coches « Ne plus demander ». Le service gratuit est limité à environ 20 000 caractères par vérification. Ne l'utilise pas pour un texte confidentiel si ton labo ou ton entreprise l'interdit.

Tes données (texte, règles, glossaire, favoris, checklist, historique) sont enregistrées dans le `localStorage` du navigateur, uniquement sur l'appareil utilisé.

## Mettre en ligne avec GitHub Pages

```bash
git init
git add .
git commit -m "Fluo"
git branch -M main
git remote add origin https://github.com/<ton-identifiant>/fluo.git
git push -u origin main
```

Ensuite, sur GitHub : **Settings → Pages → Source : Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**. Une à deux minutes plus tard, l'outil est en ligne à `https://<ton-identifiant>.github.io/fluo/`.

Une fois en ligne, on peut installer Fluo comme une application (icône d'installation dans la barre d'adresse de Chrome ou Edge) et l'utiliser hors ligne.

**À chaque mise à jour du site**, change `VERSION` dans `sw.js` (par exemple `fluo-v6`), pour que les visiteurs reçoivent la nouvelle version.

## Utiliser en local

Ouvre `index.html` dans un navigateur. Tout fonctionne, sauf l'utilisation hors ligne, qui n'existe que sur un site en `https`.

## Structure

```
index.html            page et onglets
css/style.css         mise en forme (thème clair et sombre)
js/data.js            contenu : phrases (P), mots (W), connecteurs (C), faux amis (F),
                      checklist (CK), lexique (LEX), exemples
js/engine.js          moteur du vérificateur, sans DOM : règles (R, REP), analyse(), docCheck()
js/app.js             interface
sw.js                 cache pour l'utilisation hors ligne
tests/engine.test.js  tests du moteur
```

Pour enrichir le contenu, modifie surtout `js/data.js`. Pour une nouvelle règle, ajoute une entrée dans `R`, dans `js/engine.js` :

```js
{id:'monid', re:/\bexpression\b/gi, t:'e', m:'Message affiché.', a:['suggestion 1','suggestion 2']}
```

`t` vaut `e` pour une erreur ou `s` pour une remarque de style. `a` est soit une liste de suggestions, soit une fonction qui reçoit le texte trouvé et renvoie cette liste.

## Tests

```bash
npm test
```

Il faut Node 18 ou plus, sans aucune dépendance. Les tests tournent aussi automatiquement sur GitHub à chaque `push`, avec GitHub Actions (`.github/workflows/tests.yml`). Ajoute un test dès que tu crées une règle : c'est ce qui évite qu'une nouvelle règle en casse une autre sans qu'on s'en rende compte.

## Limites

- Le vérificateur repose sur des règles fixes. Sans LanguageTool, il ne voit pas la plupart des fautes de grammaire.
- L'onglet Article ne lit qu'un seul fichier. Un renvoi vers une étiquette définie dans un fichier inclus avec `\input` est donc signalé à tort.
- Le lexique couvre l'automatique et la dynamique du véhicule. À compléter pour d'autres domaines.

## Licence

MIT, voir `LICENSE`.
