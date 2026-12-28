import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { ContentService } from './core/content.service';
import { mount, text } from './core/testing/mount';

describe('AppComponent', () => {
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
    vi.unstubAllGlobals();
  });
});
