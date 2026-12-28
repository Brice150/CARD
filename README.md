<div align="center">
<img height="130" width="130" src="./src/assets/images/logo-aurele.svg" alt="">
</div>

# CARD, un site d’entreprise paramétrable

[![CI](https://github.com/Brice150/CARD/actions/workflows/ci.yml/badge.svg)](https://github.com/Brice150/CARD/actions/workflows/ci.yml)

Site vitrine avec carte de visite interactive, pages À propos, Contact et
Recrutement. Angular 21 (zoneless), [Socle UI](https://github.com/Brice150/Socle-UI),
ngx-sonner, GitHub Pages.

**En ligne :** [brice150.github.io/CARD](https://brice150.github.io/CARD/?ref=demo) (entreprise fictive)

## Un code, plusieurs entreprises

Tout ce que le site affiche vient d’un objet `SiteContent`
(`src/app/core/content.model.ts`). Sans paramètre, le site lit
`content/carte.json`. `?ref=demo` affiche l’entreprise fictive
(`demo-content.ts`), et `?ref=<nom>` un autre fichier `content/<nom>.json`.
La section `recruitment` est facultative : sans elle, ni page ni lien.
Sans `contact.endpoint`, le formulaire n’envoie rien.

Un contenu privé ne se range pas dans le dépôt : la CI l’écrit dans le site
construit depuis le secret `SITE_CONTENT`. En local, déposer le fichier dans
`content/carte.json` (ignoré par git), puis ouvrir `/`.

## Développer

```bash
npm install
npm start
npm run test:ci
npm run format:check
npm run lint
```

La couverture est verrouillée à 100 %.

## Déploiement

Chaque push sur `main` construit le site et le publie sur GitHub Pages.

Une fois, avant la première publication : ajouter au dépôt le secret
`SITE_CONTENT`, le contenu privé en JSON. Sans lui, le déploiement s’arrête et
le site en ligne reste en l’état.
