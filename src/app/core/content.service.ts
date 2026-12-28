import { DOCUMENT, Injectable, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SiteContent } from './content.model';
import { demoContent } from './demo-content';

/** Paramètre d'URL qui choisit le contenu affiché. */
export const CONTENT_PARAM = 'ref';

/** Contenu affiché sans paramètre : l'adresse imprimée sur le QR code. */
export const DEFAULT_KEY = 'carte';

/** Valeur du paramètre qui affiche la démonstration. */
export const DEMO_KEY = 'demo';

/** Le nom du contenu demandé. */
export function contentKey(search: string): string {
  const key = new URLSearchParams(search).get(CONTENT_PARAM);
  // Un nom simple seulement : le paramètre ne doit pas pouvoir désigner un
  // autre chemin que `content/<nom>.json`.
  return key && /^[a-z0-9-]+$/.test(key) ? key : DEFAULT_KEY;
}

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly content = signal<SiteContent>(demoContent);
  /** Le contenu demandé n'a pas pu être lu. */
  readonly failed = signal(false);

  async load(search = this.document.location.search): Promise<void> {
    const key = contentKey(search);
    if (key !== DEMO_KEY) {
      try {
        const response = await fetch(
          new URL(`content/${key}.json`, this.document.baseURI),
        );
        if (!response.ok) throw new Error(String(response.status));
        this.content.set((await response.json()) as SiteContent);
      } catch {
        // Pas de repli sur la démonstration : un visiteur ne doit pas prendre
        // les coordonnées fictives pour les bonnes.
        this.failed.set(true);
        return;
      }
    }
    this.describe();
  }

  private describe(): void {
    const { seo } = this.content();
    this.title.setTitle(seo.title);
    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({
      name: 'robots',
      content: seo.indexed ? 'index, follow' : 'noindex, nofollow',
    });
  }
}
