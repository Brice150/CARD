<div align="center">
<img height="130" width="130" src="./src/assets/images/logo-aurele.svg" alt="">
</div>

# CARD, un site d’entreprise paramétrable

[![CI](https://github.com/Brice150/CARD/actions/workflows/ci.yml/badge.svg)](https://github.com/Brice150/CARD/actions/workflows/ci.yml)

Site vitrine avec carte de visite interactive, pages À propos, Contact et
Recrutement. Angular 21 (zoneless), [Socle UI](https://github.com/Brice150/Socle-UI),
ngx-sonner, Firebase Hosting.

**En ligne :** [vitrine-entreprise.web.app](https://vitrine-entreprise.web.app/) (entreprise fictive)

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

La couverture est verrouillée à 95 % (88 % des branches), vérifiée par la suite complète
(`npm run test:ci`). Sur une pull request, la CI ne lance que les tests des
fichiers touchés (`npm run test:affected`).

## Déploiement

Chaque push sur `main` construit le site et le publie sur Firebase Hosting.
Il faut au dépôt les secrets `FIREBASE_SERVICE_ACCOUNT` (clé JSON d’un compte
de service du projet) et `SITE_CONTENT` (contenu privé en JSON).

GitHub Pages ne sert plus que `docs/`, la redirection de l’ancienne adresse
vers le contenu privé. Réglage à faire une fois le site publié sur Firebase :
Settings → Pages → Deploy from a branch → `main`, dossier `/docs`.
