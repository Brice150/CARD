import { mount } from '../../core/testing/mount';
import {
  CardComponent,
  DEMO_DELAY,
  DEMO_HOLD,
  MAX_TILT,
} from './card.component';

describe('CardComponent', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  const pointer = (pointerType: string) =>
    ({
      pointerType,
      clientX: 100,
      clientY: 0,
      currentTarget: {
        getBoundingClientRect: () => ({
          left: 0,
          top: 0,
          width: 100,
          height: 50,
        }),
      },
    }) as unknown as PointerEvent;

  it('montre son verso puis revient, à l’arrivée', async () => {
    vi.useFakeTimers();
    const card = (await mount(CardComponent)).componentInstance;

    await vi.advanceTimersByTimeAsync(DEMO_DELAY);
    expect(card.flipped()).toBe(true);
    await vi.advanceTimersByTimeAsync(DEMO_HOLD);
    expect(card.flipped()).toBe(false);
  });

  it('reste immobile si les animations sont réduites', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const card = (await mount(CardComponent)).componentInstance;

    await vi.advanceTimersByTimeAsync(DEMO_DELAY);
    expect(card.flipped()).toBe(false);
  });

  it('se retourne au clic, sauf sur une coordonnée', async () => {
    const fixture = await mount(CardComponent);
    const card = fixture.componentInstance;
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLElement>('.front')!.click();
    expect(card.flipped()).toBe(true);
    element.querySelector<HTMLElement>('.back button')!.click();
    expect(card.flipped()).toBe(true);
    element.querySelector<HTMLElement>('.flip-button')!.click();
    expect(card.flipped()).toBe(false);
  });

  it('ne s’incline que sous une souris', async () => {
    const card = (await mount(CardComponent)).componentInstance;

    card.onPointerMove(pointer('touch'));
    expect(card.tilt()).toEqual({ x: 0, y: 0 });
    card.onPointerMove(pointer('mouse'));
    expect(card.tilt()).toEqual({ x: MAX_TILT, y: MAX_TILT });
    card.resetTilt();
    expect(card.tilt()).toEqual({ x: 0, y: 0 });
  });
});
