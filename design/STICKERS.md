# Stickers du personnage

Les visuels servis sont dans `public/stickers/`, en **320×320 PNG transparent**.
Les originaux en 1254×1254 sont conservés dans `design/stickers-sources/`
(exclus du dépôt via `.gitignore`, ils pèsent ~10 Mo).

Pour en utiliser un : une balise `<img src="/stickers/<nom>.png" alt="">`, le
personnage étant décoratif partout où il apparaît.

## Correspondance actuelle

| Fichier | Sticker | Où il apparaît |
|---|---|---|
| `kimiya-reflechit.png` | doigt sur le menton | À propos, 1re case de « Mon parcours » (circuit) |
| `kimiya-salut.png` | main levée, sourire | À propos, 2e case (trame) ; page Bio, sous la bulle |
| `kimiya-pouce.png` | pouce levé | À propos, 3e case (baie de serveurs) ; Contact, après l'envoi réussi |
| `kimiya-motive.png` | poings levés, étincelles | À propos, 4e case (lignes de concentration) |
| `kimiya-dodo.png` | bâillement, ZZZ | non utilisé |
| `kimiya-coeur.png` | cœur avec les mains | non utilisé |

## Format

- **PNG à fond transparent** (les sources ont un fond blanc : le détourer, sinon
  un carré blanc apparaîtra sur le fond crème et sur le fond sombre).
- **320×320 px suffit** : la plus grande taille affichée est d'environ 200 px. Les
  sources en 1250×1250 pèsent inutilement lourd.
- WebP accepté aussi.
