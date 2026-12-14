import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../core/language/language.service';
import { Reveal } from '../../../shared/reveal/reveal';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, Reveal],
  templateUrl: './hero.html',
  styleUrl: './hero.less',
})
export class Hero {
  private readonly languageService = inject(LanguageService);
  readonly t = this.languageService.t;

  /** Teilt die Headline am Akzentwort, damit es per <mark> hervorgehoben werden kann. */
  readonly titleParts = computed(() => {
    const { heroTitle: title, heroAccent: accent } = this.t();
    const i = title.indexOf(accent);
    if (!accent || i < 0) {
      return { before: title, accent: '', after: '' };
    }
    return { before: title.slice(0, i), accent, after: title.slice(i + accent.length) };
  });
}
