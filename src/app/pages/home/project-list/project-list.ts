import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/language/language.service';
import { Reveal } from '../../../shared/reveal/reveal';

@Component({
  selector: 'app-project-list',
  imports: [Reveal],
  templateUrl: './project-list.html',
  styleUrl: './project-list.less',
})
export class ProjectList {
  private readonly languageService = inject(LanguageService);
  readonly t = this.languageService.t;
}
