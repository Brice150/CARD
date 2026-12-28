import { FormControl, Validators } from '@angular/forms';
import { fieldError } from './field-error';

describe('fieldError', () => {
  it('attend que le champ ait été visité', () => {
    expect(
      fieldError(new FormControl('', Validators.required)),
    ).toBeUndefined();
  });

  it.each([
    ['', Validators.required, 'obligatoire'],
    ['a', Validators.email, 'invalide'],
    ['a', Validators.minLength(2), 'trop court'],
    ['abc', Validators.maxLength(2), 'trop long'],
  ])('explique l’erreur de « %s »', (value, validator, expected) => {
    const control = new FormControl(value, validator);
    control.markAsTouched();

    expect(fieldError(control)).toContain(expected);
  });
});
