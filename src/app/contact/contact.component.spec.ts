import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { toast } from 'ngx-sonner';
import { demoContent } from '../core/demo-content';
import { mount, text } from '../core/testing/mount';
import { ContactComponent } from './contact.component';

const connected = {
  ...demoContent,
  contact: { ...demoContent.contact, endpoint: 'https://forms.example.com/x' },
};

const message = {
  name: 'Ada',
  category: 'particulier',
  email: 'ada@example.com',
  subject: 'Visite',
  message: 'Bonjour',
};

describe('ContactComponent', () => {
  afterEach(() => vi.restoreAllMocks());

  it('reprend la catégorie de l’URL, si elle existe', async () => {
    const fixture = await mount(ContactComponent, { category: 'particulier' });
    const { form } = fixture.componentInstance;
    expect(form.controls.category.value).toBe('particulier');

    fixture.componentRef.setInput('category', 'inconnue');
    await fixture.whenStable();
    expect(form.controls.category.value).toBe('');
  });

  it('signale les champs à corriger', async () => {
    const fixture = await mount(ContactComponent);

    fixture.componentInstance.submit();
    await fixture.whenStable();

    expect(text(fixture)).toContain('Ce champ est obligatoire');
  });

  it('n’envoie rien sur le site de démonstration', async () => {
    const fixture = await mount(ContactComponent);
    fixture.componentInstance.form.setValue(message);
    const info = vi.spyOn(toast, 'info');

    fixture.componentInstance.submit();

    TestBed.inject(HttpTestingController).verify();
    expect(info).toHaveBeenCalledWith(expect.stringContaining('démonstration'));
  });

  it('envoie une seule fois, puis confirme', async () => {
    const fixture = await mount(ContactComponent, {}, connected);
    const component = fixture.componentInstance;
    component.form.setValue(message);

    const success = vi.spyOn(toast, 'success');

    component.submit();
    component.submit();
    const request = TestBed.inject(HttpTestingController).expectOne(
      connected.contact.endpoint,
    );
    expect(request.request.body.name).toBe('Ada (Particulier)');
    request.flush({});

    expect(success).toHaveBeenCalled();
    expect(component.sending()).toBe(false);
  });

  it('garde le message quand l’envoi échoue', async () => {
    const fixture = await mount(ContactComponent, {}, connected);
    const component = fixture.componentInstance;
    component.form.setValue(message);

    const error = vi.spyOn(toast, 'error');

    component.submit();
    TestBed.inject(HttpTestingController)
      .expectOne(connected.contact.endpoint)
      .flush('', { status: 500, statusText: 'Erreur' });

    expect(component.form.controls.message.value).toBe('Bonjour');
    expect(error).toHaveBeenCalled();
  });
});
