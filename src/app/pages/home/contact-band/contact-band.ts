import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../../core/language/language.service';
import { ContactForm } from './contact-form/contact-form';
import { Reveal } from '../../../shared/reveal/reveal';

@Component({
  selector: 'app-contact-band',
  imports: [ContactForm, Reveal],
  templateUrl: './contact-band.html',
  styleUrl: './contact-band.less',
  // Anker und Messfläche für den Header ist das ganze dunkle Band (inkl. Padding), nicht nur der Inhalt.
  host: { id: 'kontakt' },
})
export class ContactBand {
  private readonly languageService = inject(LanguageService);
  readonly t = this.languageService.t;

  /** Überschrift, am Akzentwort geteilt (wie im Hero), damit es in Akzentfarbe stehen kann. */
  readonly titleParts = computed(() => {
    const { contactTitle: title, contactAccent: accent } = this.t();
    const i = title.indexOf(accent);
    if (!accent || i < 0) {
      return { before: title, accent: '', after: '' };
    }
    return { before: title.slice(0, i), accent, after: title.slice(i + accent.length) };
  });

  /** E-Mail-Zeile aus den Kontaktdaten (groß dargestellt). */
  readonly mail = computed(() => this.t().contactRows.find((r) => r.href?.startsWith('mailto:')));

  /** Übrige verlinkte Kontaktzeilen (LinkedIn, GitHub). */
  readonly socials = computed(() =>
    this.t().contactRows.filter((r) => r.href && !r.href.startsWith('mailto:')),
  );
}
