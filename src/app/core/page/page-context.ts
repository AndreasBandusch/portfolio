import { Injectable, signal } from '@angular/core';

/**
 * Wer gerade angezeigt wird, melden die Seiten selbst. Der Header sitzt außerhalb
 * des Router-Outlets und kennt beim Prerendern die URL noch nicht verlässlich;
 * so steht schon im statischen HTML die richtige Variante (Startseite:
 * Verfügbarkeits-Pille, Unterseiten: "Zur Startseite").
 */
@Injectable({ providedIn: 'root' })
export class PageContext {
  readonly isHome = signal(true);
}
