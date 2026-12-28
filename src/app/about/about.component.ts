import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@brice150/socle-ui/button';
import { ContentService } from '../core/content.service';
import { EmphasisComponent } from '../shared/emphasis.component';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [RouterLink, ButtonComponent, EmphasisComponent, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  readonly site = inject(ContentService).content;
}
