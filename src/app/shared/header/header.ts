import { PLATFORM_ID, afterNextRender, inject, signal, Component, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { LangCode } from '../../core/language/language.types';
import { LanguageService } from '../../core/language/language.service';
import { PageContext } from '../../core/page/page-context';

const SECTION_IDS = ['ueber-mich', 'technologien', 'projekte', 'kontakt'] as const;

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.less',
  host: { '(document:keydown.escape)': 'closeMenu()', '[class.is-dark]': 'onDark()' },
})
export class Header {
  private readonly languageService = inject(LanguageService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  readonly t = this.languageService.t;
  readonly lang = this.languageService.lang;
  readonly menuOpen = signal(false);

  /** Startseite? Unterseiten (Impressum/Datenschutz) zeigen statt der Verfügbarkeits-Pille "Zur Startseite". */
  readonly isHome = inject(PageContext).isHome;

  /** Vom scroll-spy Observer gesetzt; leer, solange die Startseite nicht aktiv ist. */
  readonly activeSection = signal<string>('');

  /** Liegt der Header gerade über einer dunklen Fläche (Kontaktband, Fußzeile)? Dann helle Schrift. */
  readonly onDark = signal(false);

  private observer?: IntersectionObserver;
  private readonly intersecting = new Set<string>();

  constructor() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    afterNextRender(() => {
      this.setupObserver();
      this.watchDarkSurface();
    });

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => {
        requestAnimationFrame(() => this.updateDark());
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
    this.setMenu(!this.menuOpen());
  }

  closeMenu(): void {
    if (this.menuOpen()) {
      this.setMenu(false);
    }
  }

  /**
   * Der Header ist durchsichtig (wie in der Vorlage) und hat Tintenschrift — über dem
   * Kontaktband und der Fußzeile (beide Tinte) wäre sie unleserlich. Gemessen wird,
   * ob eine dieser Flächen die Mittellinie des Headers (≈ 39 px) überdeckt.
   */
  private watchDarkSurface(): void {
    let frame = 0;
    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          this.updateDark();
        });
      }
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    });
    this.updateDark();
  }

  private updateDark(): void {
    const line = 39;
    const surfaces = [this.document.getElementById('kontakt'), this.document.querySelector('app-footer')];
    this.onDark.set(
      surfaces.some((el) => {
        const r = el?.getBoundingClientRect();
        return !!r && r.top <= line && r.bottom >= line;
      }),
    );
  }

  /** Offenes Menü sperrt das Scrollen der Seite dahinter. */
  private setMenu(open: boolean): void {
    this.menuOpen.set(open);
    this.document.body.style.overflow = open ? 'hidden' : '';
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
