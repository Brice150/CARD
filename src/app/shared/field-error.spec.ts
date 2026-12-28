import { signal } from '@angular/core';
import { ValidationError } from '@angular/forms/signals';
import { fieldError } from './field-error';

const field = (touched: boolean, kind: string) => ({
  touched: signal(touched),
  errors: signal([{ kind } as ValidationError.WithFieldTree]),
});

describe('fieldError', () => {
  it('attend que le champ ait été visité', () => {
    expect(fieldError(field(false, 'required'))).toBeUndefined();
  });

  it.each([
    ['required', 'obligatoire'],
    ['email', 'invalide'],
    ['minLength', 'trop court'],
    ['maxLength', 'trop long'],
  ])('explique l’erreur « %s »', (kind, expected) => {
    expect(fieldError(field(true, kind))).toContain(expected);
  });
});
