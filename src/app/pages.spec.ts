import { AboutComponent } from './about/about.component';
import { demoContent } from './core/demo-content';
import { mount, text } from './core/testing/mount';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';

describe('pages', () => {
  it('présente l’entreprise et ses profils à l’accueil', async () => {
    const fixture = await mount(HomeComponent);

    expect(text(fixture)).toContain('Je suis un particulier');
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('h1 em')
        ?.textContent,
    ).toBe('soin');
  });

  it('présente l’histoire, les biens et les valeurs', async () => {
    const fixture = await mount(AboutComponent);

    expect(text(fixture)).toContain('Notre histoire');
    expect(
      (fixture.nativeElement as HTMLElement).querySelectorAll('figure'),
    ).toHaveLength(demoContent.about.goods.length);
  });

  it('annonce la démonstration en pied de page', async () => {
    const fixture = await mount(FooterComponent);

    expect(text(fixture)).toContain('Entreprise fictive');
  });

  it('cache le recrutement quand l’entreprise ne recrute pas', async () => {
    const fixture = await mount(
      HeaderComponent,
      {},
      { ...demoContent, recruitment: undefined },
    );

    expect(text(fixture)).not.toContain('Recrutement');
  });
});
