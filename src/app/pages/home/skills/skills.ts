import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../../core/language/language.service';
import { Reveal } from '../../../shared/reveal/reveal';

@Component({
  selector: 'app-skills',
  imports: [Reveal],
  templateUrl: './skills.html',
  styleUrl: './skills.less',
})
export class Skills {
  private readonly languageService = inject(LanguageService);
  readonly t = this.languageService.t;

  /** Technologien nach Gruppe für die drei Karten. */
  readonly groups = computed(() => {
    const { skillGroupTitles, skills } = this.t();
    return skillGroupTitles.map((title, i) => ({
      title,
      items: skills.filter((s) => s.group === i).map((s) => s.name),
    }));
  });
}
