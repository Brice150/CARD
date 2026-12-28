import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';

/** Affiche un titre du contenu, les mots entre *astérisques* en valeur. */
@Component({
  selector: 'app-emphasis',
  // Sur une ligne : la ponctuation doit rester collée au mot mis en valeur.
  // prettier-ignore
  template: `@for (part of parts(); track $index) {@if ($odd) {<em>{{ part }}</em>} @else {<ng-container>{{ part }}</ng-container>}}`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmphasisComponent {
  readonly text = input.required<string>();
  readonly parts = computed(() => this.text().split('*'));
}
