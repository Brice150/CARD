import { FieldState } from '@angular/forms/signals';

/** Le message à afficher sous un champ, une fois que le visiteur y est passé. */
export function fieldError(
  field: Pick<FieldState<unknown>, 'touched' | 'errors'>,
): string | undefined {
  const kinds = field.errors().map((error) => error.kind);
  if (!field.touched() || !kinds.length) {
    return undefined;
  }
  if (kinds.includes('required')) return 'Ce champ est obligatoire';
  if (kinds.includes('email')) return 'L’adresse e-mail est invalide';
  if (kinds.includes('minLength')) return 'Ce champ est trop court';
  return 'Ce champ est trop long';
}
