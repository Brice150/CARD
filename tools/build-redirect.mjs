/**
 * Construit ce que sert désormais GitHub Pages : une redirection de l'ancienne
 * adresse (cartes de visite, QR code, favoris) vers Firebase Hosting, avec le
 * paramètre qui désigne le contenu de la carte.
 *
 * L'adresse de destination vient de `.firebaserc`, seul endroit à modifier si
 * le projet Firebase change de nom.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const { projects } = JSON.parse(await readFile('.firebaserc', 'utf8'));
const origin = `https://${projects.default}.web.app`;
const home = `${origin}/home?ref=carte`;

const page = `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>Redirection…</title>
    <script>
      // Le chemin suit : un ancien lien vers /CARD/contact arrive sur /contact.
      var path = location.pathname.replace(/^\\/card\\/?/i, '/');
      var params = new URLSearchParams(location.search);
      params.set('ref', 'carte');
      location.replace('${origin}' + path + '?' + params + location.hash);
    </script>
    <noscript><meta http-equiv="refresh" content="0; url=${home}" /></noscript>
  </head>
  <body>
    <p><a href="${home}">Continuer vers le site</a></p>
  </body>
</html>
`;

await mkdir('dist/redirect', { recursive: true });
// GitHub Pages sert 404.html pour les liens profonds.
await writeFile('dist/redirect/index.html', page);
await writeFile('dist/redirect/404.html', page);
console.log(`✔ Redirection vers ${origin} générée.`);
