/**
 * Écrit le contenu privé dans le site construit, à partir de la variable
 * d'environnement SITE_CONTENT (un secret GitHub) : il n'entre jamais dans le
 * dépôt.
 *
 * Usage : node tools/write-content.mjs <dossier du site>
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const REQUIRED = [
  'name',
  'brand',
  'logo',
  'seo',
  'hero',
  'card',
  'coordinates',
  'profiles',
  'about',
  'contact',
  'footer',
];

const [siteDir] = process.argv.slice(2);
if (!siteDir) throw new Error('Dossier du site manquant.');

let content;
try {
  content = JSON.parse(process.env.SITE_CONTENT ?? '');
} catch {
  // Le message d'origine citerait le secret dans les journaux, publics.
  throw new Error('SITE_CONTENT n’est pas un JSON valide.');
}

const missing = REQUIRED.filter((key) => !content?.[key]);
if (missing.length) {
  throw new Error(`SITE_CONTENT incomplet, il manque : ${missing.join(', ')}.`);
}

await mkdir(join(siteDir, 'content'), { recursive: true });
await writeFile(
  join(siteDir, 'content', 'carte.json'),
  JSON.stringify(content),
);
console.log('✔ Contenu privé ajouté au site.');
