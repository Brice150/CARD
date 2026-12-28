import { AbstractControl } from '@angular/forms';

/** Le message à afficher sous un champ, une fois que le visiteur y est passé. */
export function fieldError(control: AbstractControl): string | undefined {
  if (!control.touched || !control.errors) {
    return undefined;
  }
  if (control.errors['required']) return 'Ce champ est obligatoire';
  if (control.errors['email']) return 'L’adresse e-mail est invalide';
  if (control.errors['minlength']) return 'Ce champ est trop court';
  return 'Ce champ est trop long';
}
