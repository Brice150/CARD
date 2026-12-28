import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { CopyButtonComponent } from '@brice150/socle-ui/copy-button';
import { ContentService } from '../../core/content.service';

/** Inclinaison maximale de la carte sous le pointeur, en degrés. */
export const MAX_TILT = 8;
/** Démonstration à l'arrivée : la carte montre son verso, puis revient. */
export const DEMO_DELAY = 1400;
export const DEMO_HOLD = 2600;

@Component({
  selector: 'app-card',
  imports: [CopyButtonComponent],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  readonly site = inject(ContentService).content;

  /** Verso visible. */
  readonly flipped = signal(false);
  /** Inclinaison suivant le pointeur. */
  readonly tilt = signal({ x: 0, y: 0 });

  private demo: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    // Un seul aller-retour à l'arrivée, pour montrer que la carte a deux faces.
    afterNextRender(() => {
      if (globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      this.demo = [
        setTimeout(() => this.flipped.set(true), DEMO_DELAY),
        setTimeout(() => this.flipped.set(false), DEMO_DELAY + DEMO_HOLD),
      ];
    });
    inject(DestroyRef).onDestroy(() => this.stopDemo());
  }

  toggle(): void {
    this.stopDemo();
    this.flipped.update((flipped) => !flipped);
  }

  /** Un clic sur la carte la retourne, sauf sur une coordonnée à copier. */
  onCardClick(event: MouseEvent): void {
    if ((event.target as Element).closest('button')) {
      this.stopDemo();
      return;
    }
    this.toggle();
  }

  /** Seule une souris incline la carte : au doigt, le geste sert à la retourner. */
  onPointerMove(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') {
      return;
    }

    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    this.tilt.set({
      x: Math.round((0.5 - y) * 2 * MAX_TILT * 10) / 10,
      y: Math.round((x - 0.5) * 2 * MAX_TILT * 10) / 10,
    });
  }

  resetTilt(): void {
    this.tilt.set({ x: 0, y: 0 });
  }

  private stopDemo(): void {
    this.demo.forEach(clearTimeout);
    this.demo = [];
  }
}
