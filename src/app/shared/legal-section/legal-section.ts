import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageContext } from '../../core/page/page-context';
import { ContentBlock } from '../../core/language/language.types';

@Component({
  selector: 'app-legal-section',
  imports: [RouterLink],
  templateUrl: './legal-section.html',
  styleUrl: './legal-section.less',
})
export class LegalSection {
  constructor() {
    inject(PageContext).isHome.set(false);
  }

  readonly kicker = input.required<string>();
  readonly title = input.required<string>();
  readonly blocks = input.required<ContentBlock[]>();

  /** Teilt eine Zeile am Linktext, damit nur dieser Teil zum Link wird. */
  parts(line: string, phrase?: string): { text: string; link: boolean }[] {
    const i = phrase ? line.indexOf(phrase) : -1;
    if (!phrase || i < 0) {
      return [{ text: line, link: false }];
    }
    return [
      { text: line.slice(0, i), link: false },
      { text: phrase, link: true },
      { text: line.slice(i + phrase.length), link: false },
    ];
  }
}
