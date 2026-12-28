import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { contentKey, ContentService } from './content.service';
import { demoContent } from './demo-content';

const other = {
  ...demoContent,
  name: 'Autre entreprise',
  seo: { title: 'Autre', description: 'Autre site', indexed: false },
};

describe('ContentService', () => {
  const robots = () => TestBed.inject(Meta).getTag('name="robots"')?.content;
  afterEach(() => vi.unstubAllGlobals());

  it('n’accepte qu’un nom simple', () => {
    expect(contentKey('?ref=demo')).toBe('demo');
    expect(contentKey('')).toBe('carte');
    expect(contentKey('?ref=../secret')).toBe('carte');
  });

  it('affiche la démonstration à la demande', async () => {
    const service = TestBed.inject(ContentService);
    await service.load('?ref=demo');

    expect(service.content()).toBe(demoContent);
    expect(TestBed.inject(Title).getTitle()).toBe(demoContent.seo.title);
    expect(robots()).toBe('index, follow');
  });

  it('charge le contenu privé sans paramètre', async () => {
    const fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(other),
    });
    vi.stubGlobal('fetch', fetch);
    const service = TestBed.inject(ContentService);

    await service.load('');

    expect(String(fetch.mock.calls[0][0])).toContain('content/carte.json');
    expect(service.content().name).toBe('Autre entreprise');
    expect(robots()).toBe('noindex, nofollow');
  });

  it('ne se rabat pas sur la démonstration si la lecture échoue', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
    const service = TestBed.inject(ContentService);

    await service.load('?ref=carte');

    expect(service.failed()).toBe(true);
  });
});
