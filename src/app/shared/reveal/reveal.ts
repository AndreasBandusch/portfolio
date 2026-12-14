import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input, numberAttribute } from '@angular/core';

/**
 * Blendet ein Element beim Hineinscrollen weich ein.
 *
 * `<h2 appReveal>` oder gestaffelt `<p [appReveal]="2">` (Schritt × 100 ms).
 *
 * Das Ausgangs-Styling (`.reveal`, siehe styles/effects.less) wird erst nach dem
 * Rendern im Browser gesetzt, damit das vorgerenderte HTML vollständig sichtbar
 * bleibt. Elemente, die beim Laden schon im Viewport stehen, werden gar nicht
 * erst versteckt — sonst würde der Inhalt nach der Hydration kurz aufblitzen.
 * Bei `prefers-reduced-motion` passiert nichts.
 */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  /** Verzögerungsschritt (× 100 ms), um mehrere Elemente zu staffeln. */
  readonly appReveal = input(0, { transform: (v: unknown) => numberAttribute(v, 0) });

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const el = this.el.nativeElement;

      if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        return;
      }

      el.style.setProperty('--reveal-delay', `${this.appReveal() * 100}ms`);
      el.classList.add('reveal');

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
            observer.disconnect();
          }
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
      );
      observer.observe(el);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
