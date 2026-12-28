import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@brice150/socle-ui/button';
import { ContentService } from '../core/content.service';
import { EmphasisComponent } from '../shared/emphasis.component';
import { RevealDirective } from '../shared/reveal.directive';
import { CardComponent } from './card/card.component';

@Component({
  selector: 'app-home',
  imports: [
    CardComponent,
    RouterLink,
    ButtonComponent,
    EmphasisComponent,
    RevealDirective,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  readonly site = inject(ContentService).content;
}
