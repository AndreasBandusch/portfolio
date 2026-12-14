import { Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';

/** Alles, was beim Überfahren den Cursor-Punkt vergrößert. */
const HOVER_SELECTOR = 'a, button, input, textarea, select, label, [data-cursor-hover]';

/**
 * Cursor-Punkt, der dem Mauszeiger folgt und über Klickbarem wächst.
 *
 * Nur bei Geräten mit echter Maus (`hover: hover` + `pointer: fine`); auf
 * Touch-Geräten und im SSR-Lauf passiert nichts. Der Systemcursor bleibt
 * sichtbar — der Punkt ist reine Zierde und per `aria-hidden` ausgeblendet.
 * Hover-Erkennung per Event-Delegation, damit auch später gerenderte Elemente
 * (Routenwechsel, Sprachumschaltung) erfasst werden.
 */
@Component({
  selector: 'app-cursor',
  template: '',
  styleUrl: './cursor.less',
  host: { 'aria-hidden': 'true' },
})
export class Cursor {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (!matchMedia('(hover: hover) and (pointer: fine)').matches) {
        return;
      }

      const el = this.host.nativeElement;

      const onMove = (e: MouseEvent) => {
        el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
        el.classList.add('is-active');
      };
      const onOver = (e: MouseEvent) => {
        el.classList.toggle('is-hover', !!(e.target as Element | null)?.closest?.(HOVER_SELECTOR));
      };
      const onLeave = () => el.classList.remove('is-active', 'is-hover');

      document.addEventListener('mousemove', onMove, { passive: true });
      document.addEventListener('mouseover', onOver, { passive: true });
      document.documentElement.addEventListener('mouseleave', onLeave);

      this.destroyRef.onDestroy(() => {
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseover', onOver);
        document.documentElement.removeEventListener('mouseleave', onLeave);
      });
    });
  }
}
