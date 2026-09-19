import { PLATFORM_ID, afterNextRender, inject, signal, Component, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { LangCode } from '../../core/language/language.types';
import { LanguageService } from '../../core/language/language.service';

const SECTION_IDS = ['top', 'projekte', 'ueber-mich', 'technologien'] as const;

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.less',
})
export class Header {
  private readonly languageService = inject(LanguageService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly t = this.languageService.t;
  readonly lang = this.languageService.lang;
  readonly menuOpen = signal(false);

  /** Vom scroll-spy Observer gesetzt; leer, solange die Startseite nicht aktiv ist. */
  readonly activeSection = signal<string>('');

  private observer?: IntersectionObserver;
  private readonly intersecting = new Set<string>();

  constructor() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    afterNextRender(() => this.setupObserver());

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => {
        const path = event.urlAfterRedirects.split(/[?#]/)[0];
        if (path !== '/') {
          // Sofort zurücksetzen statt bis zum nächsten Frame zu warten, sonst
          // bleibt der zuletzt aktive Home-Link kurz sichtbar aktiv.
          this.observer?.disconnect();
          this.intersecting.clear();
          this.activeSection.set('');
          return;
        }
        requestAnimationFrame(() => this.setupObserver());
      });
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  setLang(lang: LangCode): void {
    this.languageService.setLang(lang);
  }

  private setupObserver(): void {
    this.observer?.disconnect();
    this.intersecting.clear();

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => !!el,
    );

    if (elements.length === 0) {
      // Nicht auf der Startseite — keine der Fragment-Links soll aktiv wirken.
      this.activeSection.set('');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.intersecting.add(entry.target.id);
          } else {
            this.intersecting.delete(entry.target.id);
          }
        }

        // Unterste noch sichtbare Sektion in Dokumentreihenfolge gewinnt.
        const active = SECTION_IDS.filter((id) => this.intersecting.has(id)).pop();
        if (active) {
          this.activeSection.set(active);
        }
      },
      // Zählt als "aktiv", sobald eine Sektion unter dem sticky Header (70px)
      // steht und noch nicht in den unteren 60% des Viewports verschwunden ist.
      { rootMargin: '-70px 0px -60% 0px', threshold: 0 },
    );

    elements.forEach((el) => this.observer!.observe(el));
  }
}
