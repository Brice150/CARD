import { HttpClient } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  linkedSignal,
  inject,
  input,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  email,
  form,
  FormField,
  maxLength,
  minLength,
  required,
} from '@angular/forms/signals';
import { ButtonComponent } from '@brice150/socle-ui/button';
import { CopyButtonComponent } from '@brice150/socle-ui/copy-button';
import { InputComponent } from '@brice150/socle-ui/input';
import { SelectComponent } from '@brice150/socle-ui/select';
import { TextareaComponent } from '@brice150/socle-ui/textarea';
import { toast } from 'ngx-sonner';
import { ContentService } from '../core/content.service';
import { EmphasisComponent } from '../shared/emphasis.component';
import { fieldError } from '../shared/field-error';
import { RevealDirective } from '../shared/reveal.directive';

const EMPTY = { name: '', email: '', subject: '', message: '' };

@Component({
  selector: 'app-contact',
  imports: [
    FormField,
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
  readonly sending = signal(false);
  readonly fieldError = fieldError;

  /** Ignore une catégorie d'URL que l'entreprise ne propose pas. */
  private readonly selectedCategory = computed(
    () =>
      this.options().find(({ value }) => value === this.category())?.value ??
      '',
  );

  /** La catégorie suit l'URL ; le reste de la saisie reste en place. */
  readonly model = linkedSignal<string, typeof EMPTY & { category: string }>({
    source: () => this.selectedCategory(),
    computation: (category, previous) => ({
      ...(previous?.value ?? EMPTY),
      category,
    }),
  });
  readonly form = form(this.model, (path) => {
    for (const text of [path.name, path.subject]) {
      required(text);
      minLength(text, 2);
      maxLength(text, 50);
    }
    required(path.category);
    required(path.email);
    email(path.email);
    required(path.message);
    minLength(path.message, 4);
    maxLength(path.message, 500);
  });

  submit(): void {
    if (this.sending()) {
      return;
    }
    if (this.form().invalid()) {
      this.form().markAsTouched();
      return;
    }

    const { endpoint } = this.site().contact;
    if (!endpoint) {
      toast.info('Site de démonstration : aucun message n’est envoyé.');
      this.clear();
      return;
    }

    this.sending.set(true);
    const { name, category, email, subject, message } = this.model();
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
          this.sending.set(false);
          toast.success('Message envoyé, merci !');
          this.clear();
        },
        // Le message est gardé pour que le visiteur puisse réessayer.
        error: () => {
          this.sending.set(false);
          toast.error('Message non envoyé, réessayez.');
        },
      });
  }

  clear(): void {
    this.form().reset({ ...EMPTY, category: this.selectedCategory() });
  }
}
