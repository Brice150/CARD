<div align="center">
<img height="130" width="130" src="./src/assets/images/logo-aurele.svg" alt="">
</div>

# CARD, un site d’entreprise paramétrable

[![CI](https://github.com/Brice150/CARD/actions/workflows/ci.yml/badge.svg)](https://github.com/Brice150/CARD/actions/workflows/ci.yml)

Site vitrine avec carte de visite interactive, pages À propos, Contact et
Recrutement. Angular 21 (zoneless), [Socle UI](https://github.com/Brice150/Socle-UI),
Firebase Hosting.

**En ligne :** [vitrine-immo.web.app](https://vitrine-immo.web.app/) (entreprise fictive)

## Un code, plusieurs entreprises

Tout ce que le site affiche vient d’un objet `SiteContent`
(`src/app/core/content.model.ts`). Sans paramètre, c’est la démonstration
(`demo-content.ts`). Avec `?ref=<nom>`, le site lit `content/<nom>.json`.
La section `recruitment` est facultative : sans elle, ni page ni lien.
Sans `contact.endpoint`, le formulaire n’envoie rien.

Un contenu privé ne se range pas dans le dépôt : la CI l’écrit dans le site
construit depuis le secret `SITE_CONTENT`. En local, déposer le fichier dans
`content/carte.json` (ignoré par git), puis ouvrir `/?ref=carte`.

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

Chaque push sur `main` construit et publie le site. Une fois le contenu privé
en ligne, l’ancienne adresse GitHub Pages est remplacée par une redirection.

Mise en route, une fois :

1. Créer le projet Firebase `vitrine-immo` (ou reporter son nom dans
   `.firebaserc`) et activer Hosting.
2. Ajouter au dépôt le secret `FIREBASE_SERVICE_ACCOUNT` : la clé JSON d’un
   compte de service autorisé à publier sur Hosting.
3. Ajouter le secret `SITE_CONTENT` : le contenu privé, en JSON.
4. Lancer le workflow **CI** depuis l’onglet Actions.
