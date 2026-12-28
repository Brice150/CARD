import { HttpClient } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent } from '@brice150/socle-ui/button';
import { CopyButtonComponent } from '@brice150/socle-ui/copy-button';
import { InputComponent } from '@brice150/socle-ui/input';
import { SelectComponent } from '@brice150/socle-ui/select';
import { TextareaComponent } from '@brice150/socle-ui/textarea';
import { ContentService } from '../core/content.service';
import { EmphasisComponent } from '../shared/emphasis.component';
import { fieldError } from '../shared/field-error';
import { RevealDirective } from '../shared/reveal.directive';

export type SendStatus = 'idle' | 'sending' | 'sent' | 'demo' | 'error';

@Component({
  selector: 'app-contact',
  imports: [
    ReactiveFormsModule,
    ButtonComponent,
    CopyButtonComponent,
    InputComponent,
    SelectComponent,
    TextareaComponent,
    EmphasisComponent,
    RevealDirective,
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  readonly site = inject(ContentService).content;

  /** Renseigné par la route `contact/:category`. */
  readonly category = input<string>();

  readonly options = computed(() =>
    this.site().profiles.map(({ id, label }) => ({ value: id, label })),
  );
  readonly status = signal<SendStatus>('idle');
  readonly fieldError = fieldError;

  /** Ignore une catégorie d'URL que l'entreprise ne propose pas. */
  private readonly selectedCategory = computed(
    () =>
      this.options().find(({ value }) => value === this.category())?.value ??
      '',
  );

  readonly form = inject(FormBuilder).nonNullable.group({
    name: [
      '',
      [Validators.required, Validators.minLength(2), Validators.maxLength(50)],
    ],
    category: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    subject: [
      '',
      [Validators.required, Validators.minLength(2), Validators.maxLength(50)],
    ],
    message: [
      '',
      [Validators.required, Validators.minLength(4), Validators.maxLength(500)],
    ],
  });

  constructor() {
    effect(() => {
      this.form.controls.category.setValue(this.selectedCategory());
    });
  }

  submit(): void {
    if (this.status() === 'sending') {
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { endpoint } = this.site().contact;
    if (!endpoint) {
      this.status.set('demo');
      this.clear();
      return;
    }

    this.status.set('sending');
    const { name, category, email, subject, message } = this.form.getRawValue();
    const label = this.options().find(({ value }) => value === category)?.label;

    this.http
      .post(endpoint, {
        name: `${name} (${label})`,
        replyto: email,
        subject,
        message,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.status.set('sent');
          this.clear();
        },
        // Le message est gardé pour que le visiteur puisse réessayer.
        error: () => this.status.set('error'),
      });
  }

  clear(): void {
    this.form.reset({ category: this.selectedCategory() });
  }
}
