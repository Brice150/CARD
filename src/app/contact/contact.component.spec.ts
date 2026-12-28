import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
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

    fixture.componentInstance.submit();
    await fixture.whenStable();

    TestBed.inject(HttpTestingController).verify();
    expect(text(fixture)).toContain('aucun message n’est envoyé');
  });

  it('envoie une seule fois, puis confirme', async () => {
    const fixture = await mount(ContactComponent, {}, connected);
    const component = fixture.componentInstance;
    component.form.setValue(message);

    component.submit();
    component.submit();
    const request = TestBed.inject(HttpTestingController).expectOne(
      connected.contact.endpoint,
    );
    expect(request.request.body.name).toBe('Ada (Particulier)');
    request.flush({});
    await fixture.whenStable();

    expect(text(fixture)).toContain('Message envoyé, merci');
  });

  it('garde le message quand l’envoi échoue', async () => {
    const fixture = await mount(ContactComponent, {}, connected);
    const component = fixture.componentInstance;
    component.form.setValue(message);

    component.submit();
    TestBed.inject(HttpTestingController)
      .expectOne(connected.contact.endpoint)
      .flush('', { status: 500, statusText: 'Erreur' });
    await fixture.whenStable();

    expect(component.form.controls.message.value).toBe('Bonjour');
    expect(text(fixture)).toContain('Message non envoyé');
  });
});
