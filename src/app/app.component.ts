import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SkipLinkComponent } from '@brice150/socle-ui/skip-link';
import { ButtonComponent } from '@brice150/socle-ui/button';
import { ToasterLabelsDirective } from '@brice150/socle-ui/toaster-labels';
import { NgxSonnerToaster } from 'ngx-sonner';
import { ContentService } from './core/content.service';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    SkipLinkComponent,
    ButtonComponent,
    NgxSonnerToaster,
    ToasterLabelsDirective,
  ],
  template: `
    @if (content.failed()) {
      <main class="unavailable">
        <h1>Page momentanément indisponible</h1>
        <p>Vérifiez votre connexion, puis réessayez.</p>
        <button uiButton variant="primary" type="button" (click)="reload()">
          Réessayer
        </button>
      </main>
    } @else {
      <ui-skip-link target="contenu" />
      <app-header />
      <main id="contenu">
        <router-outlet />
      </main>
      <app-footer />
      <ngx-sonner-toaster
        uiToasterLabels
        theme="dark"
        position="bottom-center"
        [closeButton]="true"
      />
    }
  `,
  styles: `
    .unavailable {
      display: grid;
      place-content: center;
      justify-items: center;
      gap: 8px;
      padding: 24px;
      text-align: center;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  readonly content = inject(ContentService);

  reload(): void {
    location.reload();
  }
}
