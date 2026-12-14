import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { LanguageService } from '../../../core/language/language.service';
import { Reveal } from '../../../shared/reveal/reveal';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  templateUrl: './about.html',
  styleUrl: './about.less',
})
export class About {
  private readonly languageService = inject(LanguageService);
  readonly t = this.languageService.t;

  private readonly lightbox = viewChild.required<ElementRef<HTMLDialogElement>>('lightbox');

  openLightbox(): void {
    this.lightbox().nativeElement.showModal();
  }

  closeLightbox(): void {
    this.lightbox().nativeElement.close();
  }

  /** Klick neben das Bild (auf den Backdrop) schließt das Lightbox-Fenster. */
  onLightboxClick(event: MouseEvent): void {
    if (event.target === this.lightbox().nativeElement) {
      this.closeLightbox();
    }
  }
}
