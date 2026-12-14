import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/language/language.service';

/**
 * Laufband mit den Technologien. Rein dekorativ — die Liste steht
 * vollständig im Abschnitt "Technologien", daher aria-hidden.
 * Die Liste wird doppelt gerendert; die Animation schiebt um genau die
 * Hälfte, so entsteht die Endlosschleife ohne Sprung.
 */
@Component({
  selector: 'app-marquee',
  templateUrl: './marquee.html',
  styleUrl: './marquee.less',
  host: { 'aria-hidden': 'true' },
})
export class Marquee {
  private readonly languageService = inject(LanguageService);
  readonly t = this.languageService.t;
  readonly copies = [0, 1];
}
