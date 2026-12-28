import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { ContentService } from './core/content.service';
import { mount, text } from './core/testing/mount';

describe('AppComponent', () => {
  // jsdom n’a pas `matchMedia`, que les notifications consultent, y compris à
  // leur destruction : il reste en place pour tout le fichier.
  beforeAll(() =>
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: () => ({
        matches: false,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      }),
    }),
  );
  afterEach(() => vi.unstubAllGlobals());

  it('encadre la page de l’entête et du pied', async () => {
    const fixture = await mount(AppComponent);
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('app-header')).not.toBeNull();
    expect(element.querySelector('app-footer')).not.toBeNull();
    expect(text(fixture)).toContain('Recrutement');
  });

  it('propose de réessayer quand le contenu manque', async () => {
    const fixture = await mount(AppComponent);
    const reload = vi.fn();
    vi.stubGlobal('location', { reload });

    TestBed.inject(ContentService).failed.set(true);
    await fixture.whenStable();
    (fixture.nativeElement as HTMLElement).querySelector('button')!.click();

    expect(text(fixture)).toContain('indisponible');
    expect(reload).toHaveBeenCalled();
  });
});
