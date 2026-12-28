import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  provideRouter,
  Router,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { ContentService } from './core/content.service';
import { demoContent } from './core/demo-content';

describe('routes', () => {
  async function visit(url: string): Promise<string> {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    return TestBed.inject(Router).url;
  }

  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes, withComponentInputBinding()),
      ],
    }),
  );

  it('garde le paramètre de contenu lors d’une redirection', async () => {
    expect(await visit('/inconnue?ref=carte')).toBe('/home?ref=carte');
  });

  it('ouvre chaque page', async () => {
    const harness = await RouterTestingHarness.create();
    for (const url of [
      '/about',
      '/contact',
      '/contact/particulier',
      '/recrutement',
    ]) {
      await harness.navigateByUrl(url);
      expect(TestBed.inject(Router).url).toBe(url);
    }
  });

  it('ferme le recrutement quand l’entreprise ne recrute pas', async () => {
    TestBed.inject(ContentService).content.set({
      ...demoContent,
      recruitment: undefined,
    });

    expect(await visit('/recrutement?ref=carte')).toBe('/home?ref=carte');
  });
});
