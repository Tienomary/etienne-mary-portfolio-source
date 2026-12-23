# Portfolio d’Étienne Mary

Site en français consacré à la robotique, à la vision par ordinateur et à mes travaux de doctorat à Bordeaux.

## Développement

Utiliser Node.js 22.13 ou une version plus récente.

```sh
npm ci
npm run dev
```

## Vérification

```sh
npm run lint
npm test
```

Les tests génèrent le site statique avec Next.js et vérifient les dix pages, les liens locaux, les métadonnées et les PDF diffusés. Après la compilation, `npm start` permet de prévisualiser le résultat.

## Publication

Le site [etiennemary.fr](https://etiennemary.fr) est relié à la branche `main` sur Hostinger. La commande `npm run build` produit le site statique dans `dist/client`. Next.js génère les pages de projet directement à partir de `data/projects.ts`, sans serveur HTTP temporaire. La variable `GITHUB_PAGES=true` est réservée à l’export sous le chemin du dépôt GitHub.

La page Recherche partage l’article de conférence et une synthèse publique du comité de suivi individuel. Garder les rapports de travail et les documents internes hors du dépôt public.
