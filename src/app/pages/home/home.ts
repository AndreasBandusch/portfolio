import { Component, inject } from '@angular/core';
import { PageContext } from '../../core/page/page-context';
import { Hero } from './hero/hero';
import { Marquee } from './marquee/marquee';
import { ProjectList } from './project-list/project-list';
import { About } from './about/about';
import { Skills } from './skills/skills';
import { ContactBand } from './contact-band/contact-band';

@Component({
  selector: 'app-home',
  imports: [Hero, Marquee, ProjectList, About, Skills, ContactBand],
  templateUrl: './home.html',
})
export class Home {
  constructor() {
    inject(PageContext).isHome.set(true);
  }
}
