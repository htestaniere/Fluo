# Fluo

*Écrire un article scientifique en anglais, au surligneur.*

Fluo est un outil web pour rédiger un article scientifique en anglais quand on est francophone. Il n'y a rien à installer, il fonctionne hors ligne une fois chargé, et ton texte reste dans ton navigateur (sauf si tu actives LanguageTool).

**Le site tient dans un seul fichier : `index.html`.** Il contient déjà toute la mise en forme et tout le code, donc il fonctionne même si les dossiers se perdent à l'upload.

## Mettre en ligne (GitHub Pages)

1. Sur GitHub, crée un dépôt vide nommé `Fluo`, ou vide celui qui existe déjà.
2. Dézippe `fluo.zip`, puis ouvre le dossier `fluo`.
3. Sur la page du dépôt, clique sur **Add file → Upload files**. Glisse-dépose tout le contenu du dossier `fluo` : les fichiers **et** les dossiers `src` et `tests`. Clique ensuite sur **Commit changes**.
4. Va dans **Settings → Pages**. Pour **Source**, choisis *Deploy from a branch*. Pour la branche, choisis `main` et le dossier `/ (root)`, puis clique sur **Save**.
5. Une à deux minutes plus tard, le site est en ligne à `https://<ton-identifiant>.github.io/Fluo/`.

Pour le site, il faut `index.html`, `sw.js`, `manifest.webmanifest` et les icônes (`icon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`). Le reste sert à le faire évoluer.

Une fois en ligne, on peut installer Fluo comme une application (icône d'installation dans la barre d'adresse de Chrome ou Edge, ou *Partager → Sur l'écran d'accueil* sur iPhone) et l'utiliser hors ligne.

## Ce que fait Fluo

| Onglet | Rôle |
|---|---|
| **Vérifier mon texte** | Surligne, dans du texte ou une source LaTeX : faux amis, incohérences (acronymes, termes, glossaire), répétitions rapprochées, style, phrases de plus de 30 mots. Un clic applique la suggestion, Ctrl+Z annule. On peut y ajouter ses propres règles et voir ses erreurs les plus fréquentes. LanguageTool est disponible en option. |
| **Article (.tex)** | Vérifie les renvois vers les figures, tableaux et équations, l'ordre des citations, la longueur du résumé et la densité de chaque section. |
| **Phrases types** | Environ 190 tournures classées par partie de l'article. |
| **Lexique FR → EN** | Environ 140 termes : automatique, véhicule, hydraulique, essais, maths. |
| **Mots & connecteurs**, **Faux amis** | Synonymes avec leurs nuances, connecteurs logiques, pièges courants. |
| **Résumé**, **Nuancer**, **Reviewers**, **Checklist** | Assistant de résumé, échelle de certitude, lettre de réponse aux reviewers, relecture avant soumission. |

Raccourcis : Alt+↓ et Alt+↑ pour passer d'une remarque à l'autre, Alt+Entrée pour appliquer la première suggestion.

**LanguageTool** (optionnel) envoie le texte au service en ligne api.languagetool.org pour vérifier la grammaire. Fluo te demande ton accord avant chaque envoi. Le service gratuit est limité à environ 20 000 caractères par vérification. Ne l'utilise pas pour un texte confidentiel.

## Modifier Fluo

```
index.html               le site (généré, ne pas modifier directement)
src/index.template.html  structure de la page
src/style.css            mise en forme
src/data.js              contenu : phrases (P), mots (W), connecteurs (C), faux amis (F),
                         checklist (CK), lexique (LEX), exemples
src/engine.js            moteur du vérificateur : règles (R, REP), analyse(), docCheck()
src/app.js               interface
build.js                 assemble src/ en index.html
tests/engine.test.js     tests du moteur
sw.js                    cache pour l'utilisation hors ligne
```

Après une modification dans `src/` :

```bash
npm test         # vérifie le moteur (Node 18 ou plus, sans dépendance)
npm run build    # régénère index.html
```

Ensuite, change `VERSION` dans `sw.js` (par exemple `fluo-v9`) et envoie le tout sur GitHub. Sinon, les visiteurs garderont l'ancienne version en cache.

Pour ajouter une règle au vérificateur, ajoute une entrée dans `R`, dans `src/engine.js` :

```js
{id:'monid', re:/\bexpression\b/gi, t:'e', m:'Message affiché.', a:['suggestion 1','suggestion 2']}
```

`t` vaut `e` pour une erreur ou `s` pour une remarque de style.

Les tests tournent automatiquement sur GitHub à chaque envoi (onglet **Actions**). Il faut pour cela le dossier `.github`, invisible dans le Finder : Cmd+Maj+. l'affiche.

## Limites

- Le vérificateur repose sur des règles fixes. Sans LanguageTool, il ne voit pas la plupart des fautes de grammaire.
- L'onglet Article ne lit qu'un seul fichier `.tex`. Un renvoi vers une étiquette définie dans un fichier inclus avec `\input` est donc signalé à tort.

## Licence

MIT, voir `LICENSE`.
