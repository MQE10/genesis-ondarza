import { Component, inject, input } from '@angular/core';
import { LangService, Txt } from '../core/lang';

/** Título bilingüe del portafolio: idioma activo en recto, el otro en cursiva ligera. */
@Component({
  selector: 'app-heading',
  template: `<h2>{{ i18n.t(text()) }} <span [attr.lang]="i18n.other()">/ {{ i18n.alt(text()) }}</span></h2>`,
  styles: `
    h2 { font-size: clamp(1.75rem, 3.4vw, 2.75rem); font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; }
    span { font-size: 0.72em; font-weight: 300; font-style: italic; color: var(--text); letter-spacing: 0; white-space: nowrap; }
  `,
})
export class Heading {
  protected readonly i18n = inject(LangService);
  readonly text = input.required<Txt>();
}
