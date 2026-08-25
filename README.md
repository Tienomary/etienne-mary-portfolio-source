# Portfolio d’Étienne Mary

Portfolio personnel consacré à la robotique, l’intelligence artificielle, la vision par ordinateur, les systèmes embarqués et la recherche doctorale.

## Développement local

Prérequis : Node.js 22.13 ou plus récent.

```bash
npm ci
npm run dev
```

Le site utilise Next.js avec vinext. Toutes les routes sont exportées en fichiers statiques afin de pouvoir être hébergées sur GitHub Pages.

## Vérification

```bash
npm test
```

Cette commande construit le site puis vérifie les principales pages et informations de contact.

## Publication

Chaque changement envoyé sur la branche `main` déclenche automatiquement le workflow GitHub Pages. Le site est publié à l’adresse :

<https://tienomary.github.io/etienne-mary-portfolio-source/>
