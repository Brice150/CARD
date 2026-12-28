import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CopyButtonComponent } from '@brice150/socle-ui/copy-button';
import { ContentService } from '../core/content.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, CopyButtonComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  readonly site = inject(ContentService).content;
  readonly year = new Date().getFullYear();
}
