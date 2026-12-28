import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent } from '@brice150/socle-ui/button';
import {
  FilterChip,
  FilterChipsComponent,
} from '@brice150/socle-ui/filter-chips';
import { InputComponent } from '@brice150/socle-ui/input';
import { SelectComponent } from '@brice150/socle-ui/select';
import { TextareaComponent } from '@brice150/socle-ui/textarea';
import { toast } from 'ngx-sonner';
import { ContentService } from '../core/content.service';
import { EmphasisComponent } from '../shared/emphasis.component';
import { fieldError } from '../shared/field-error';
import { RevealDirective } from '../shared/reveal.directive';

export const ALL_CONTRACTS = 'all';
export const SPONTANEOUS = 'spontanee';

@Component({
  selector: 'app-recruitment',
  imports: [
    ReactiveFormsModule,
    ButtonComponent,
    FilterChipsComponent,
    InputComponent,
    SelectComponent,
    TextareaComponent,
    EmphasisComponent,
    RevealDirective,
  ],
  templateUrl: './recruitment.component.html',
  styleUrl: './recruitment.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecruitmentComponent {
  readonly site = inject(ContentService).content;
  /** La route n'est atteinte que si le contenu propose du recrutement. */
  readonly recruitment = computed(() => this.site().recruitment!);

  readonly contract = signal(ALL_CONTRACTS);
  readonly filters = computed<FilterChip[]>(() => {
    const { jobs } = this.recruitment();
    return [
      { value: ALL_CONTRACTS, label: 'Toutes', count: jobs.length },
      ...[...new Set(jobs.map((job) => job.contract))].map((contract) => ({
        value: contract,
        label: contract,
        count: jobs.filter((job) => job.contract === contract).length,
      })),
    ];
  });
  readonly jobs = computed(() =>
    this.recruitment().jobs.filter(
      (job) =>
        this.contract() === ALL_CONTRACTS || job.contract === this.contract(),
    ),
  );
  readonly options = computed(() => [
    ...this.recruitment().jobs.map(({ id, title }) => ({
      value: id,
      label: title,
    })),
    { value: SPONTANEOUS, label: 'Candidature spontanée' },
  ]);

  readonly fieldError = fieldError;
  private readonly application =
    viewChild.required<ElementRef<HTMLElement>>('application');

  readonly form = inject(FormBuilder).nonNullable.group({
    name: [
      '',
      [Validators.required, Validators.minLength(2), Validators.maxLength(50)],
    ],
    email: ['', [Validators.required, Validators.email]],
    job: [SPONTANEOUS, [Validators.required]],
    message: [
      '',
      [Validators.required, Validators.minLength(4), Validators.maxLength(500)],
    ],
  });

  apply(jobId: string): void {
    this.form.controls.job.setValue(jobId);
    const section = this.application().nativeElement;
    section.scrollIntoView?.({ behavior: 'smooth' });
    section.focus({ preventScroll: true });
  }

  /** La page est une démonstration : la candidature n'est envoyée nulle part. */
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.form.reset();
    toast.info('Site de démonstration : aucune candidature n’est envoyée.');
  }
}
