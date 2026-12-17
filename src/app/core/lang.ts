import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

export type Lang = 'es' | 'en';
export type Txt = Readonly<Record<Lang, string>>;

const KEY = 'go-lang';

@Injectable({ providedIn: 'root' })
export class LangService {
  private readonly doc = inject(DOCUMENT);
  readonly lang = signal<Lang>(this.read());

  constructor() {
    effect(() => {
      const lang = this.lang();
      this.doc.documentElement.lang = lang;
      try {
        localStorage.setItem(KEY, lang);
      } catch {
        // Almacenamiento bloqueado: el idioma vive solo en esta visita.
      }
    });
  }

  /** Texto en el idioma activo. */
  t(text: Txt): string {
    return text[this.lang()];
  }

  /** Texto en el otro idioma (acompaña a los títulos, como en el PDF). */
  alt(text: Txt): string {
    return text[this.other()];
  }

  other(): Lang {
    return this.lang() === 'es' ? 'en' : 'es';
  }

  toggle(): void {
    this.lang.set(this.other());
  }

  private read(): Lang {
    try {
      return localStorage.getItem(KEY) === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  }
}
