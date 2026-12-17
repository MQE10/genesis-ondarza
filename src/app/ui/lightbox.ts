import { Component, ElementRef, computed, inject, input, signal, viewChild } from '@angular/core';
import { LangService } from '../core/lang';
import { ArtId } from '../data/art';
import { Art } from './art';

@Component({
  selector: 'app-lightbox',
  imports: [Art],
  host: { '(document:keydown)': 'onKey($event)' },
  template: `
    <dialog #dialog [attr.aria-label]="label()" (close)="open.set(false)" (click)="onBackdrop($event)">
      @if (open()) {
        <app-art [name]="current()" [alt]="label() + ', ' + (index() + 1)" [eager]="true" />
        <div class="bar">
          <button type="button" (click)="step(-1)" [disabled]="pieces().length < 2">{{ i18n.t({ es: 'Anterior', en: 'Previous' }) }}</button>
          <span aria-live="polite">{{ index() + 1 }} / {{ pieces().length }}</span>
          <button type="button" (click)="step(1)" [disabled]="pieces().length < 2">{{ i18n.t({ es: 'Siguiente', en: 'Next' }) }}</button>
        </div>
        <button type="button" class="close" (click)="dialog.close()" [attr.aria-label]="i18n.t({ es: 'Cerrar', en: 'Close' })">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
      }
    </dialog>
  `,
  styles: `
    dialog { width: 100%; height: 100dvh; max-width: none; max-height: none; margin: 0; border: 0; padding: 64px clamp(16px, 5vw, 72px) 0; background: #1c0a11; color: #fff; overflow: hidden; }
    dialog[open] { display: grid; grid-template-rows: minmax(0, 1fr) 76px; }
    dialog:focus-visible { outline: none; }
    dialog::backdrop { background: #1c0a11; }
    app-art { min-height: 0; width: 100%; max-width: 1280px; margin-inline: auto; }
    .bar { display: grid; grid-template-columns: 1fr 80px 1fr; align-items: center; width: 100%; max-width: 420px; margin-inline: auto; text-align: center; font-size: 0.9375rem; }
    button { min-height: 48px; }
    .bar button:hover { text-decoration: underline; text-underline-offset: 5px; }
    button:disabled { opacity: 0.4; cursor: default; }
    :focus-visible { outline-color: #fff; outline-offset: -2px; }
    .close { position: absolute; top: 8px; right: clamp(8px, 4vw, 60px); width: 48px; display: grid; place-items: center; }
  `,
})
export class Lightbox {
  protected readonly i18n = inject(LangService);
  readonly pieces = input.required<ArtId[]>();
  readonly label = input.required<string>();

  protected readonly open = signal(false);
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.pieces()[this.index()]);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  show(piece: ArtId): void {
    this.index.set(Math.max(0, this.pieces().indexOf(piece)));
    this.open.set(true);
    this.dialog().nativeElement.showModal();
  }

  protected step(by: number): void {
    const total = this.pieces().length;
    this.index.update((i) => (i + by + total) % total);
  }

  protected onKey(event: KeyboardEvent): void {
    if (!this.open()) return;
    if (event.key === 'ArrowRight') this.step(1);
    if (event.key === 'ArrowLeft') this.step(-1);
  }

  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.dialog().nativeElement.close();
  }
}
