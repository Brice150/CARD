import { toast } from 'ngx-sonner';
import { mount } from '../core/testing/mount';
import { RecruitmentComponent, SPONTANEOUS } from './recruitment.component';

describe('RecruitmentComponent', () => {
  it('filtre les offres par contrat', async () => {
    const fixture = await mount(RecruitmentComponent);

    fixture.componentInstance.contract.set('Alternance');
    await fixture.whenStable();

    expect(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.job'),
    ).toHaveLength(1);
  });

  it('présélectionne le poste choisi', async () => {
    const fixture = await mount(RecruitmentComponent);
    const component = fixture.componentInstance;

    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>('.job button')!
      .click();

    expect(component.form.controls.job.value).toBe('gestion-locative');
  });

  it('valide la candidature sans l’envoyer', async () => {
    const fixture = await mount(RecruitmentComponent);
    const component = fixture.componentInstance;

    const info = vi.spyOn(toast, 'info');
    component.submit();
    expect(info).not.toHaveBeenCalled();

    component.form.setValue({
      name: 'Ada',
      email: 'ada@example.com',
      job: SPONTANEOUS,
      message: 'Bonjour',
    });
    component.submit();

    expect(info).toHaveBeenCalledWith(
      expect.stringContaining('aucune candidature'),
    );
  });
});
